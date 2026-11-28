"use server";

import { z } from "zod";
import { createSafeAction } from "@/shared/lib/safe-action";
import { MEDIA_KINDS, MEDIA_KIND_NAMES, checkFileForKind } from "@/shared/constants/media";
import { requireAdmin } from "../permissions";
import { UserFacingError } from "../errors";
import { newIncomingPath, UPLOAD_BUCKET } from "../media/storage";

const requestSchema = z.object({
  kind: z.enum(MEDIA_KIND_NAMES as [string, ...string[]]),
  type: z.string().max(100),
  size: z.number().int().min(1),
});

/**
 * Issues a one-time link the browser uses to send one file straight to private storage.
 * The file is only used once a save action checks and processes it.
 */
export const requestUploadAction = createSafeAction(
  {
    schema: requestSchema,
    role: "manager",
    rateLimit: { key: "media-upload", limit: 120, window: "10m" },
  },
  async ({ kind, type, size }, { adminClient, sessionClient, user }) => {
    const mediaKind = kind as keyof typeof MEDIA_KINDS;
    if (MEDIA_KINDS[mediaKind].role === "admin") await requireAdmin(sessionClient);

    const problem = checkFileForKind(mediaKind, { type, size });
    if (problem) throw new UserFacingError(problem);

    const path = newIncomingPath(mediaKind, user!.id);
    const { data, error } = await adminClient.storage
      .from(UPLOAD_BUCKET)
      .createSignedUploadUrl(path);
    if (error || !data) throw new UserFacingError("Uploads are unavailable. Please try again.");
    return { path: data.path, token: data.token };
  },
);
