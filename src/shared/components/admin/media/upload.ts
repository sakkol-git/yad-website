import { requestUploadAction } from "@/server/actions/media.actions";
import { createClient } from "@/shared/lib/supabase/client";
import { checkFileForKind, type MediaKind } from "@/shared/constants/media";

export const UPLOAD_FAILED = "The upload didn't finish. Check your connection and try again.";

/**
 * Sends one file straight to private storage and returns its pending path. Nothing is published
 * until a server action checks and processes the file.
 */
export async function uploadFile(kind: MediaKind, file: File): Promise<string> {
  const problem = checkFileForKind(kind, file);
  if (problem) throw new Error(problem);
  const result = await requestUploadAction({ kind, type: file.type, size: file.size });
  if (!result.success || !result.data) throw new Error(result.error || UPLOAD_FAILED);
  const { error } = await createClient()
    .storage.from("uploads")
    .uploadToSignedUrl(result.data.path, result.data.token, file, { contentType: file.type });
  if (error) throw new Error(UPLOAD_FAILED);
  return result.data.path;
}

export function errorText(problem: unknown) {
  return problem instanceof Error && problem.message ? problem.message : UPLOAD_FAILED;
}
