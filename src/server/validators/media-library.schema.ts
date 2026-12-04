import { z } from "zod";
import { MEDIA_CATEGORY_VALUES, MEDIA_NAME_MAX } from "@/shared/constants/media";

const assetId = z.string().uuid("Choose the image again.");
const pendingPath = z
  .string()
  .regex(/^incoming\/[a-z]+\/[0-9a-f-]+\/[0-9a-f-]+$/, "Choose the file again.");

export const mediaNameField = z
  .string()
  .trim()
  .min(1, "Give the image a name")
  .max(MEDIA_NAME_MAX, `Keep the name under ${MEDIA_NAME_MAX} characters`);

export const mediaCategoryField = z.enum(MEDIA_CATEGORY_VALUES, {
  message: "Choose an image type",
});

export const listMediaSchema = z.object({
  search: z.string().max(200).optional(),
  category: mediaCategoryField.optional(),
  usage: z.enum(["used", "unused"]).optional(),
  page: z.number().int().min(1).max(100_000).default(1),
  limit: z.number().int().min(1).max(60).default(24),
});

/** Details shown in the upload and edit forms; checked in the browser and on the server. */
export const mediaDetailsSchema = z.object({
  name: mediaNameField,
  category: mediaCategoryField,
});

export const uploadMediaSchema = mediaDetailsSchema.extend({ path: pendingPath });
export const updateMediaSchema = mediaDetailsSchema.extend({ id: assetId });
export const replaceMediaSchema = z.object({ id: assetId, path: pendingPath });
export const deleteMediaSchema = z.object({ id: assetId });
