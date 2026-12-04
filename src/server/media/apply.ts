import type { SupabaseClient } from "@supabase/supabase-js";
import { categoryForKind, type ImageKind } from "@/shared/constants/media";
import type { ImageChange, PhotoItem, StoredPhoto } from "../validators/media.schema";
import { UserFacingError } from "../errors";
import { discardNewImages, mediaPublicUrl, publishImage } from "./storage";

/**
 * Prepares an image change for a save. Call `commit` after the record is saved or `rollback` if
 * saving failed (removes images uploaded for this save). Images a record stops using stay in the
 * media library: other records may use them, and staff delete them from the library.
 */
export interface MediaPlan<T> {
  value: T;
  commit: () => Promise<void>;
  rollback: () => Promise<void>;
}

/** Who is saving: the service client writes files, the session client reads the library. */
export interface MediaContext {
  admin: SupabaseClient;
  session: SupabaseClient;
  userId: string;
}

const NO_CLEANUP = { commit: async () => {}, rollback: async () => {} };

interface LibraryImage {
  url: string;
  width?: number;
  height?: number;
}

/**
 * Finds library images by id with the signed-in person's own access, so staff can only use
 * images of the types they may see.
 */
async function readLibraryImages(ctx: MediaContext, ids: string[]) {
  const found = new Map<string, LibraryImage>();
  if (ids.length === 0) return found;
  const { data, error } = await ctx.session
    .from("media_assets")
    .select("id, path, width, height")
    .in("id", [...new Set(ids)]);
  if (error) throw new UserFacingError("The media library couldn't be read. Please try again.");
  for (const row of data ?? []) {
    found.set(row.id, {
      url: mediaPublicUrl(ctx.admin, row.path),
      ...(row.width && row.height ? { width: row.width, height: row.height } : {}),
    });
  }
  for (const id of ids) {
    if (!found.has(id)) {
      throw new UserFacingError("A chosen library image no longer exists. Choose another image.");
    }
  }
  return found;
}

/**
 * @param name What a new upload is called in the media library, usually the record's name.
 */
export async function planImage(
  ctx: MediaContext,
  change: ImageChange,
  current: string | null,
  kind: ImageKind,
  name: string,
): Promise<MediaPlan<string | null>> {
  if (change.type === "keep") return { value: current, ...NO_CLEANUP };
  if (change.type === "remove") return { value: null, ...NO_CLEANUP };
  if (change.type === "asset") {
    const image = (await readLibraryImages(ctx, [change.id])).get(change.id)!;
    return { value: image.url, ...NO_CLEANUP };
  }
  const { url } = await publishImage(ctx.admin, change.path, kind, ctx.userId, {
    name,
    category: categoryForKind(kind),
  });
  return {
    value: url,
    commit: async () => {},
    rollback: () => discardNewImages(ctx.admin, [url]),
  };
}

/**
 * Prepares a new photo list. Existing photos may be kept, reordered or removed; new pictures
 * arrive as uploads or library images, never as arbitrary links.
 */
export async function planPhotos(
  ctx: MediaContext,
  items: PhotoItem[],
  current: StoredPhoto[],
  kind: ImageKind,
  name: string,
): Promise<MediaPlan<StoredPhoto[]>> {
  const currentUrls = new Set(current.map((p) => p.url));
  for (const item of items) {
    if ("url" in item && !currentUrls.has(item.url)) {
      throw new UserFacingError("Photos must be uploaded or chosen from the media library.");
    }
  }
  const library = await readLibraryImages(
    ctx,
    items.flatMap((item) => ("asset" in item ? [item.asset] : [])),
  );

  const created: string[] = [];
  const photos: StoredPhoto[] = [];
  try {
    for (const item of items) {
      if ("url" in item) {
        // Keep the stored size so pages can reserve space before the photo loads.
        const saved = current.find((p) => p.url === item.url);
        photos.push({ ...saved, url: item.url, alt: item.alt });
      } else if ("asset" in item) {
        photos.push({ ...library.get(item.asset)!, alt: item.alt });
      } else {
        const image = await publishImage(ctx.admin, item.upload, kind, ctx.userId, {
          name,
          category: categoryForKind(kind),
        });
        created.push(image.url);
        photos.push({ url: image.url, alt: item.alt, width: image.width, height: image.height });
      }
    }
  } catch (error) {
    await discardNewImages(ctx.admin, created);
    throw error;
  }

  return {
    value: photos,
    commit: async () => {},
    rollback: () => discardNewImages(ctx.admin, created),
  };
}

/** Runs a save with prepared image changes, cleaning up new files if it fails. */
export async function saveWithMedia<R>(
  plans: MediaPlan<unknown>[],
  save: () => Promise<R>,
): Promise<R> {
  let result: R;
  try {
    result = await save();
  } catch (error) {
    await Promise.all(plans.map((plan) => plan.rollback()));
    throw error;
  }
  await Promise.all(plans.map((plan) => plan.commit()));
  return result;
}
