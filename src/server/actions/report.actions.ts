"use server";

import { createClient } from "@/shared/lib/supabase/server";
import { revalidatePath, updateTag } from "next/cache";
import { reportsService } from "@/server/services/reports.service";
import { toUserMessage } from "@/server/errors";
import { CACHE_TAGS } from "@/server/cache-tags";
import { newReportSchema } from "@/server/validators/report.schema";

/**
 * Uploads a new annual report PDF.
 * Auth: requires admin session.
 * The PDF was already sent to private storage by the browser; `file` is its pending path.
 */
export async function uploadReportAction(input: { title: string; year: number; file: string }) {
  // Use the session client so requireAdmin can check the user's role
  const supabase = await createClient();

  try {
    const { title, year, file } = newReportSchema.parse(input);
    // requireAdmin is called inside the service with the session client
    await reportsService.uploadReport(supabase, { title, year }, file);

    revalidatePath("/admin/reports");
    revalidatePath("/report");
    updateTag(CACHE_TAGS.reports);
    return { success: true };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    // Re-map Zod errors to user-friendly messages
    if (err?.issues) {
      const first = err.issues[0];
      return { success: false, error: first?.message ?? "Validation failed." };
    }
    console.error("[ReportAction] uploadReport error:", err);
    return { success: false, error: toUserMessage(err) };
  }
}

/**
 * Updates a report's title and year (metadata only — does not re-upload the file).
 * Auth: requires admin session.
 */
export async function updateReportAction(id: string, formData: FormData) {
  const supabase = await createClient();
  const title = formData.get("title") as string;
  const yearStr = formData.get("year") as string;
  const year = parseInt(yearStr, 10);

  try {
    await reportsService.updateReport(supabase, id, { title, year });
    revalidatePath("/admin/reports");
    revalidatePath("/report");
    updateTag(CACHE_TAGS.reports);
    return { success: true };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err?.issues) {
      const first = err.issues[0];
      return { success: false, error: first?.message ?? "Validation failed." };
    }
    console.error("[ReportAction] updateReport error:", err);
    return { success: false, error: toUserMessage(err, "Failed to update report.") };
  }
}

/**
 * Deletes a report record and its associated PDF from Supabase Storage.
 * Auth: requires admin session.
 */
export async function deleteReportAction(id: string) {
  // Use session client for auth
  const supabase = await createClient();

  try {
    await reportsService.deleteReport(supabase, id);
    revalidatePath("/admin/reports");
    revalidatePath("/report");
    updateTag(CACHE_TAGS.reports);
    return { success: true };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    console.error("[ReportAction] deleteReport error:", err);
    return { success: false, error: toUserMessage(err, "Failed to delete report.") };
  }
}
