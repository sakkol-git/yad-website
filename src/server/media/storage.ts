import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { MEDIA_KINDS, type MediaKind } from "@/shared/constants/media";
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

/**
 * Turns a pending image upload into a processed public image; returns its link and size.
 * The pending file is removed either way once it has been read.
 */
export async function publishImage(
  admin: SupabaseClient,
  pendingPath: string,
  kind: Exclude<MediaKind, "report">,
  userId: string,
) {
  const bytes = await readPendingUpload(admin, pendingPath, kind, userId);
  try {
    const { buffer, width, height } = await processImage(bytes, MEDIA_KINDS[kind].preset);
    return { url: await storeImage(admin, kind, buffer), width, height };
  } finally {
    await discardPending(admin, pendingPath);
  }
}

/** Saves an already-processed image under a new unique name and returns its public link. */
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
  return admin.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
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

/**
 * Deletes our stored copies of images that are no longer used. Links to other sites are ignored.
 * Never throws: a leftover file is harmless, a failed save is not.
 */
export async function deleteImages(admin: SupabaseClient, urls: (string | null | undefined)[]) {
  const paths = [...new Set(urls.map(mediaPathFromUrl).filter((p): p is string => !!p))];
  if (paths.length === 0) return;
  const { error } = await admin.storage.from(MEDIA_BUCKET).remove(paths);
  if (error) logger.warn("Could not delete replaced images", { count: paths.length });
}
