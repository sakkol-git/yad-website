import type { SupabaseClient } from "@supabase/supabase-js";
import type { MediaKind } from "@/shared/constants/media";
import type { ImageChange, PhotoItem, StoredPhoto } from "../validators/media.schema";
import { UserFacingError } from "../errors";
import { deleteImages, publishImage } from "./storage";

type ImageKind = Exclude<MediaKind, "report">;

/**
 * Prepares an image change for a save. Call `commit` after the record is saved (removes the
 * replaced file) or `rollback` if saving failed (removes the new file).
 */
export interface MediaPlan<T> {
  value: T;
  commit: () => Promise<void>;
  rollback: () => Promise<void>;
}

export async function planImage(
  admin: SupabaseClient,
  change: ImageChange,
  current: string | null,
  kind: ImageKind,
  userId: string,
): Promise<MediaPlan<string | null>> {
  if (change.type === "keep") {
    return { value: current, commit: async () => {}, rollback: async () => {} };
  }
  if (change.type === "remove") {
    return {
      value: null,
      commit: () => deleteImages(admin, [current]),
      rollback: async () => {},
    };
  }
  const { url } = await publishImage(admin, change.path, kind, userId);
  return {
    value: url,
    commit: () => deleteImages(admin, [current]),
    rollback: () => deleteImages(admin, [url]),
  };
}

/**
 * Prepares a new photo list. Existing photos may be kept, reordered or removed, but a link can
 * only be kept if the record already has it: new pictures always arrive as uploads.
 */
export async function planPhotos(
  admin: SupabaseClient,
  items: PhotoItem[],
  current: StoredPhoto[],
  kind: ImageKind,
  userId: string,
): Promise<MediaPlan<StoredPhoto[]>> {
  const currentUrls = new Set(current.map((p) => p.url));
  for (const item of items) {
    if ("url" in item && !currentUrls.has(item.url)) {
      throw new UserFacingError("Photos must be uploaded, not linked. Please add the photo again.");
    }
  }

  const created: string[] = [];
  const photos: StoredPhoto[] = [];
  try {
    for (const item of items) {
      if ("url" in item) {
        // Keep the stored size so pages can reserve space before the photo loads.
        const saved = current.find((p) => p.url === item.url);
        photos.push({ ...saved, url: item.url, alt: item.alt });
      } else {
        const image = await publishImage(admin, item.upload, kind, userId);
        created.push(image.url);
        photos.push({ url: image.url, alt: item.alt, width: image.width, height: image.height });
      }
    }
  } catch (error) {
    await deleteImages(admin, created);
    throw error;
  }

  const kept = new Set(photos.map((p) => p.url));
  const removed = current.map((p) => p.url).filter((url) => !kept.has(url));
  return {
    value: photos,
    commit: () => deleteImages(admin, removed),
    rollback: () => deleteImages(admin, created),
  };
}

/** Runs a save with prepared image changes, cleaning up files whichever way it goes. */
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
