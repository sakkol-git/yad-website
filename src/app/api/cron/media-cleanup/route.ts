import { NextResponse } from "next/server";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { UPLOAD_BUCKET } from "@/server/media/storage";
import { logger } from "@/lib/logger";

export const dynamic = "force-dynamic";

/**
 * Daily clean-up of uploads that were never saved (a form closed after choosing a file).
 * Called by Vercel Cron, which sends `Authorization: Bearer $CRON_SECRET`.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET is not set" }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin.rpc("stale_uploads", { min_age: "24 hours" });
  if (error) {
    logger.error("Listing abandoned uploads failed", error);
    return NextResponse.json({ error: "Listing failed" }, { status: 500 });
  }
  const paths = (data ?? []) as string[];
  let removed = 0;
  for (let i = 0; i < paths.length; i += 100) {
    const batch = paths.slice(i, i + 100);
    const { error: removeError } = await admin.storage.from(UPLOAD_BUCKET).remove(batch);
    if (removeError) logger.error("Removing abandoned uploads failed", removeError);
    else removed += batch.length;
  }
  return NextResponse.json({ removed });
}
