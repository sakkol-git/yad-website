import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  MEDIA_KINDS,
  MEDIA_NAME_MAX,
  type ImageKind,
  type MediaCategory,
  type MediaKind,
} from "@/shared/constants/media";
import { logger } from "@/lib/logger";
import { UserFacingError } from "../errors";
import { checkPdf, processImage } from "./process";

export const UPLOAD_BUCKET = "uploads";
export const MEDIA_BUCKET = "media";

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";

/** Where a person's pending upload for one kind of record is placed. */
export function newIncomingPath(kind: MediaKind, userId: string) {
  return `incoming/${kind}/${userId}/${randomUUID()}`;
}

/**
 * True only for a pending upload of this kind made by this person, so nobody can claim another
 * person's file, another kind's file, or a path outside the landing area.
 */
export function isOwnIncomingPath(path: string, kind: MediaKind, userId: string) {
  if (!new RegExp(`^${UUID}$`).test(userId) || !(kind in MEDIA_KINDS)) return false;
  return new RegExp(`^incoming/${kind}/${userId}/${UUID}$`).test(path);
}

function mediaPublicPrefix() {
  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
  return `${base}/storage/v1/object/public/${MEDIA_BUCKET}/`;
}

/** The storage path behind one of our public image links, or null for any other link. */
export function mediaPathFromUrl(url: string | null | undefined) {
  const prefix = mediaPublicPrefix();
  if (!url || !url.startsWith(prefix)) return null;
  const path = decodeURIComponent(url.slice(prefix.length));
  return /^[a-z]+\/[0-9a-f-]{36}\.webp$/.test(path) ? path : null;
}

async function readPendingUpload(
  admin: SupabaseClient,
  path: string,
  kind: MediaKind,
  userId: string,
) {
  if (!isOwnIncomingPath(path, kind, userId)) {
    throw new UserFacingError("That upload isn't valid. Please choose the file again.");
  }
  const { data, error } = await admin.storage.from(UPLOAD_BUCKET).download(path);
  if (error || !data) {
    throw new UserFacingError("That upload has expired. Please choose the file again.");
  }
  if (data.size > MEDIA_KINDS[kind].maxBytes) throw new UserFacingError("This file is too large.");
  return new Uint8Array(await data.arrayBuffer());
}

async function discardPending(admin: SupabaseClient, path: string) {
  const { error } = await admin.storage.from(UPLOAD_BUCKET).remove([path]);
  if (error) logger.warn("Could not remove a processed upload", { reason: error.message });
}

/** What a new image is called and filed under in the media library. */
export interface AssetDetails {
  name: string;
  category: MediaCategory;
}

/** Reads and processes a pending image upload, removing the pending copy either way. */
export async function processPendingImage(
  admin: SupabaseClient,
  pendingPath: string,
  kind: ImageKind,
  userId: string,
) {
  const bytes = await readPendingUpload(admin, pendingPath, kind, userId);
  try {
    return await processImage(bytes, MEDIA_KINDS[kind].preset);
  } finally {
    await discardPending(admin, pendingPath);
  }
}

/**
 * Turns a pending image upload into a processed public image recorded in the media library;
 * returns its link, size and library id.
 */
export async function publishImage(
  admin: SupabaseClient,
  pendingPath: string,
  kind: ImageKind,
  userId: string,
  details: AssetDetails,
) {
  const { buffer, width, height } = await processPendingImage(admin, pendingPath, kind, userId);
  const stored = await storeImage(admin, kind, buffer);
  const id = await registerAsset(admin, { ...stored, width, height, userId, ...details });
  return { url: stored.url, path: stored.path, width, height, id };
}

/** Saves an already-processed image under a new unique name; returns its path and link. */
export async function storeImage(admin: SupabaseClient, kind: MediaKind, buffer: Buffer) {
  const path = `${kind}/${randomUUID()}.webp`;
  const { error } = await admin.storage.from(MEDIA_BUCKET).upload(path, buffer, {
    contentType: "image/webp",
    // Every file gets a new name, so it can be cached for good.
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) {
    logger.error("Image storage failed", error);
    throw new UserFacingError("The image couldn't be saved. Please try again.");
  }
  return { path, url: mediaPublicUrl(admin, path), bytes: buffer.byteLength };
}

/** The public link of a stored image. */
export function mediaPublicUrl(admin: SupabaseClient, path: string) {
  return admin.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

/**
 * Records a stored image in the media library. If that fails the file is removed, so a failed
 * upload never leaves an unnamed file behind.
 */
export async function registerAsset(
  admin: SupabaseClient,
  asset: AssetDetails & {
    path: string;
    width: number;
    height: number;
    bytes: number;
    userId: string | null;
  },
) {
  const { data, error } = await admin
    .from("media_assets")
    .insert({
      path: asset.path,
      name: asset.name.trim().slice(0, MEDIA_NAME_MAX) || "Image",
      category: asset.category,
      width: asset.width,
      height: asset.height,
      bytes: asset.bytes,
      uploaded_by: asset.userId,
    })
    .select("id")
    .single();
  if (error || !data) {
    logger.error("Recording an image in the media library failed", error);
    await removeStoredFiles(admin, [asset.path]);
    throw new UserFacingError("The image couldn't be saved. Please try again.");
  }
  return data.id as string;
}

/** Reads a pending PDF upload, checks it really is a PDF, and removes the pending copy. */
export async function takePendingPdf(admin: SupabaseClient, pendingPath: string, userId: string) {
  const bytes = await readPendingUpload(admin, pendingPath, "report", userId);
  try {
    return checkPdf(bytes);
  } finally {
    await discardPending(admin, pendingPath);
  }
}

/** Removes stored files by path. Never throws: a leftover file is found by the clean-up job. */
export async function removeStoredFiles(admin: SupabaseClient, paths: string[]) {
  const unique = [...new Set(paths)].filter(Boolean);
  if (unique.length === 0) return;
  const { error } = await admin.storage.from(MEDIA_BUCKET).remove(unique);
  if (error) logger.warn("Could not delete stored images", { count: unique.length });
}

/**
 * Removes images created during a save that then failed: their library records and files.
 * Only for images nothing else can be using yet. Never throws.
 */
export async function discardNewImages(admin: SupabaseClient, urls: (string | null | undefined)[]) {
  const paths = [...new Set(urls.map(mediaPathFromUrl).filter((p): p is string => !!p))];
  if (paths.length === 0) return;
  const { error } = await admin.from("media_assets").delete().in("path", paths);
  if (error) {
    // Keep the files: a library record without its file would show a broken image.
    logger.warn("Could not remove unsaved images from the library", { count: paths.length });
    return;
  }
  await removeStoredFiles(admin, paths);
}
