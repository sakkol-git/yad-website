"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath, updateTag } from "next/cache";
import { createSafeAction } from "@/shared/lib/safe-action";
import {
  canManageCategory,
  categoryInfo,
  isMediaCategory,
  type MediaCategory,
} from "@/shared/constants/media";
import { logger } from "@/lib/logger";
import { CACHE_TAGS } from "../cache-tags";
import { UserFacingError } from "../errors";
import { getCurrentRole } from "../permissions";
import { recordAudit } from "../services/audit.service";
import { listMediaLibrary, readUsage } from "../services/media-library.service";
import { processPendingImage, publishImage, removeStoredFiles, storeImage } from "../media/storage";
import {
  deleteMediaSchema,
  listMediaSchema,
  replaceMediaSchema,
  updateMediaSchema,
  uploadMediaSchema,
} from "../validators/media-library.schema";

const NOT_ALLOWED = "You can't manage images of this type. Ask an administrator.";
const MISSING = "This image is no longer in the library. Refresh the page.";

async function assertCanManage(session: SupabaseClient, ...categories: MediaCategory[]) {
  const role = await getCurrentRole(session);
  if (!categories.every((category) => canManageCategory(role, category))) {
    throw new UserFacingError(NOT_ALLOWED);
  }
  return role;
}

/** Reads a library record with the viewer's access; hidden types read as missing. */
async function readAsset(session: SupabaseClient, id: string) {
  const { data, error } = await session
    .from("media_assets")
    .select("id, path, name, category")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new UserFacingError("The media library couldn't be read. Please try again.");
  if (!data || !isMediaCategory(data.category)) throw new UserFacingError(MISSING);
  return data as { id: string; path: string; name: string; category: MediaCategory };
}

function refreshLibrary() {
  revalidatePath("/admin/media");
}

/** After a replacement every page that may show the image is refreshed. */
function refreshEverywhere() {
  for (const tag of Object.values(CACHE_TAGS)) updateTag(tag);
  revalidatePath("/", "layout");
}

/** A page of library images, for the picker in record forms. */
export const listMediaAction = createSafeAction(
  { schema: listMediaSchema, role: "manager" },
  async (query, { sessionClient, adminClient }) => {
    const role = await getCurrentRole(sessionClient);
    return listMediaLibrary(sessionClient, adminClient, role, query);
  },
);

/** Adds an uploaded image to the library under a name and type. */
export const uploadMediaAction = createSafeAction(
  {
    schema: uploadMediaSchema,
    role: "manager",
    rateLimit: { key: "media-library-upload", limit: 120, window: "10m" },
  },
  async ({ path, name, category }, { sessionClient, adminClient, user }) => {
    await assertCanManage(sessionClient, category);
    const image = await publishImage(adminClient, path, categoryInfo(category).kind, user!.id, {
      name,
      category,
    });
    await recordAudit(user!.id, "UPLOAD", "media_assets", image.id, { name, category });
    refreshLibrary();
    return { id: image.id, url: image.url };
  },
);

/** Renames an image or changes its type. The file and its link stay the same. */
export const updateMediaAction = createSafeAction(
  { schema: updateMediaSchema, role: "manager" },
  async ({ id, name, category }, { sessionClient, adminClient, user }) => {
    const asset = await readAsset(sessionClient, id);
    await assertCanManage(sessionClient, asset.category, category);
    const { error } = await adminClient
      .from("media_assets")
      .update({ name, category, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) throw new UserFacingError("Couldn't save the changes. Please try again.");
    await recordAudit(user!.id, "UPDATE", "media_assets", id, {
      name: { from: asset.name, to: name },
      category: { from: asset.category, to: category },
    });
    refreshLibrary();
    return true;
  },
);

/**
 * Replaces an image's file everywhere it is used. The new file gets a new link (old links are
 * cached for a year); every record is pointed at it in one database transaction, then the old
 * file is removed.
 */
export const replaceMediaAction = createSafeAction(
  {
    schema: replaceMediaSchema,
    role: "manager",
    rateLimit: { key: "media-library-upload", limit: 120, window: "10m" },
  },
  async ({ id, path }, { sessionClient, adminClient, user }) => {
    const asset = await readAsset(sessionClient, id);
    await assertCanManage(sessionClient, asset.category);
    const kind = categoryInfo(asset.category).kind;
    const { buffer, width, height } = await processPendingImage(adminClient, path, kind, user!.id);
    const stored = await storeImage(adminClient, kind, buffer);

    const { data: oldPath, error } = await adminClient.rpc("replace_media_file", {
      asset_id: id,
      new_path: stored.path,
      new_width: width,
      new_height: height,
      new_bytes: stored.bytes,
    });
    if (error || typeof oldPath !== "string") {
      logger.error("Replacing a library image failed", error);
      await removeStoredFiles(adminClient, [stored.path]);
      throw new UserFacingError(
        error?.message === "media asset not found"
          ? MISSING
          : "The image couldn't be replaced. Nothing was changed; please try again.",
      );
    }
    await removeStoredFiles(adminClient, [oldPath]);
    await recordAudit(user!.id, "REPLACE", "media_assets", id, { name: asset.name });
    refreshLibrary();
    refreshEverywhere();
    return { url: stored.url };
  },
);

/** Deletes an unused image. Images still shown on a record can't be deleted. Admins only. */
export const deleteMediaAction = createSafeAction(
  { schema: deleteMediaSchema, role: "admin" },
  async ({ id }, { sessionClient, adminClient, user }) => {
    const asset = await readAsset(sessionClient, id);
    const { data: path, error } = await adminClient.rpc("delete_media_asset", { asset_id: id });
    if (error || typeof path !== "string") {
      if (error?.message === "media in use") {
        const uses = (await readUsage(adminClient, [asset.path])).get(asset.path)?.length ?? 0;
        throw new UserFacingError(
          `This image is still used by ${uses === 1 ? "1 record" : `${uses} records`}. Remove it from those records first.`,
        );
      }
      if (error?.message === "media asset not found") throw new UserFacingError(MISSING);
      logger.error("Deleting a library image failed", error);
      throw new UserFacingError("Couldn't delete this image. Refresh the page and try again.");
    }
    await removeStoredFiles(adminClient, [path]);
    await recordAudit(user!.id, "DELETE", "media_assets", id, {
      name: asset.name,
      category: asset.category,
    });
    refreshLibrary();
    return true;
  },
);
