import type { SupabaseClient } from "@supabase/supabase-js";
import { sanitizeSearch } from "@/lib/query";
import type { MediaCategory } from "@/shared/constants/media";
import { mediaPublicUrl } from "../media/storage";

/** Most library records read for one view; far above what YAD stores. */
const MAX_ROWS = 2000;

export type UsageArea = "member" | "room" | "donor" | "partner" | "event" | "program";

export interface MediaUse {
  area: UsageArea;
  recordId: string;
  /** Null when the viewer may not see records of this area (managers and donors or rooms). */
  recordName: string | null;
}

export interface MediaItem {
  id: string;
  name: string;
  category: string;
  url: string;
  width: number | null;
  height: number | null;
  bytes: number | null;
  createdAt: string;
  updatedAt: string;
  uses: MediaUse[];
}

export type UsageFilter = "used" | "unused";

export interface MediaQuery {
  search?: string;
  category?: MediaCategory;
  usage?: UsageFilter;
  page: number;
  limit: number;
}

const ADMIN_ONLY_AREAS = new Set<UsageArea>(["donor", "room"]);

/** Where each image is used, keyed by storage path. Uses the service role (function is private). */
export async function readUsage(admin: SupabaseClient, paths?: string[]) {
  const { data, error } = await admin.rpc("media_usage", paths ? { asset_paths: paths } : {});
  if (error) throw error;
  const byPath = new Map<string, { area: UsageArea; record_id: string; record_name: string }[]>();
  for (const row of (data ?? []) as {
    path: string;
    area: UsageArea;
    record_id: string;
    record_name: string;
  }[]) {
    const list = byPath.get(row.path) ?? [];
    list.push(row);
    byPath.set(row.path, list);
  }
  return byPath;
}

/**
 * One page of the media library. Rows are read with the viewer's own session, so row-level
 * security decides which image types they see; usage comes from the service role.
 * A failed read throws, so callers never mistake it for an empty library.
 */
export async function listMediaLibrary(
  session: SupabaseClient,
  admin: SupabaseClient,
  role: string | null,
  query: MediaQuery,
): Promise<{ items: MediaItem[]; count: number; total: number }> {
  let request = session
    .from("media_assets")
    .select("id, path, name, category, width, height, bytes, created_at, updated_at")
    .order("created_at", { ascending: false })
    .order("id")
    .limit(MAX_ROWS);
  const search = sanitizeSearch(query.search);
  if (search) request = request.ilike("name", `%${search}%`);
  if (query.category) request = request.eq("category", query.category);

  const [{ data, error }, totalResult, usage] = await Promise.all([
    request,
    session.from("media_assets").select("id", { count: "exact", head: true }),
    readUsage(admin),
  ]);
  if (error) throw error;
  if (totalResult.error) throw totalResult.error;

  const all: MediaItem[] = (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    url: mediaPublicUrl(admin, row.path),
    width: row.width,
    height: row.height,
    bytes: row.bytes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    uses: (usage.get(row.path) ?? []).map((use) => ({
      area: use.area,
      recordId: use.record_id,
      recordName: role !== "admin" && ADMIN_ONLY_AREAS.has(use.area) ? null : use.record_name,
    })),
  }));
  const filtered =
    query.usage === "used"
      ? all.filter((item) => item.uses.length > 0)
      : query.usage === "unused"
        ? all.filter((item) => item.uses.length === 0)
        : all;
  const start = (query.page - 1) * query.limit;
  return {
    items: filtered.slice(start, start + query.limit),
    count: filtered.length,
    total: totalResult.count ?? all.length,
  };
}
