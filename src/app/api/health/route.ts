import { NextResponse } from "next/server";
import { createAdminClient } from "@/shared/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * Public liveness/readiness probe. Deliberately cheap and opaque: one DB ping, no
 * third-party API calls, no internal error text. Pass `Authorization: Bearer $HEALTH_CHECK_TOKEN`
 * (when set) for the per-service breakdown.
 */
export async function GET(req: Request) {
  let dbOk = false;
  try {
    const { error } = await createAdminClient().from("programs").select("id").limit(1);
    dbOk = !error;
  } catch {
    dbOk = false;
  }

  const token = process.env.HEALTH_CHECK_TOKEN;
  const detailed = !!token && req.headers.get("authorization") === `Bearer ${token}`;

  return NextResponse.json(
    {
      status: dbOk ? "ok" : "error",
      ...(detailed && {
        services: { database: dbOk ? "ok" : "error" },
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
      }),
    },
    { status: dbOk ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
