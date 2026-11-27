import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { BaseRepository } from "./base";
import { sanitizeSearch } from "@/lib/query";

export class EventsRepository extends BaseRepository<"events"> {
  constructor() {
    super("events");
  }

  async getPaginated(
    supabase: SupabaseClient<Database>,
    page: number = 1,
    limit: number = 10,
    search?: string,
    status?: string,
  ) {
    let query = supabase.from("events").select("*", { count: "exact" });

    search = sanitizeSearch(search);
    if (search) {
      query = query.ilike("name", `%${search}%`);
    }

    if (status && status !== "All Statuses") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      query = query.eq("status", status as any);
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, count, error } = await query
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw error;

    return { data, count };
  }

  async getAllPublic(supabase: SupabaseClient<Database>) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any;
    const { data, error } = await sb.from("events").select("*").order("date", { ascending: false });

    if (error) throw error;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data as any[];
  }

  async getEventStats(supabase: SupabaseClient<Database>) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any;
    const { data, error } = await sb.from("events").select("date, capacity");
    if (error) throw error;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const upcomingCount = data.filter((e: any) => new Date(e.date) >= new Date()).length || 0;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const totalCapacity = data.reduce((acc: number, e: any) => acc + (e.capacity || 0), 0) || 0;

    return { totalCount: data.length as number, upcomingCount, totalCapacity };
  }
}
