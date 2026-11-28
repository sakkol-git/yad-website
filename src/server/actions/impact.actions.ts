"use server";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/shared/types/supabase";
import { unstable_cache } from "next/cache";
import { CACHE_TAGS } from "@/server/cache-tags";
import { logger } from "@/lib/logger";

export interface ImpactStats {
  eventsRun: number;
  residents: number;
}

// Throws on failure so that a failed read is never cached.
const readImpactStats = unstable_cache(
  async (): Promise<ImpactStats> => {
    const supabase = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const [events, residents] = await Promise.all([
      supabase.from("events").select("*", { count: "exact", head: true }),
      supabase
        .from("public_members")
        .select("*", { count: "exact", head: true })
        .eq("type", "Resident")
        .eq("status", "Active"),
    ]);
    if (events.error || residents.error) throw events.error ?? residents.error;
    return { eventsRun: events.count ?? 0, residents: residents.count ?? 0 };
  },
  ["impact-stats"],
  { revalidate: 3600, tags: [CACHE_TAGS.impact] },
);

/**
 * Counts taken straight from the database, with nothing added. Returns null when
 * they can't be read, so the page never shows an invented figure.
 */
export async function getImpactStatsAction(): Promise<ImpactStats | null> {
  try {
    return await readImpactStats();
  } catch (error) {
    logger.error("Failed to fetch impact stats", error);
    return null;
  }
}
