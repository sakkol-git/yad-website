import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { BaseRepository } from "./base";
import { sanitizeSearch } from "@/lib/query";

type Booking = Database["public"]["Tables"]["bookings"]["Row"];

export class BookingsRepository extends BaseRepository<"bookings"> {
  constructor() {
    super("bookings");
  }

  async getPaginated(
    supabase: SupabaseClient<Database>,
    page: number = 1,
    limit: number = 10,
    search?: string,
    status?: Booking["status"],
    paymentStatus?: Booking["payment_status"],
  ) {
    let query = supabase.from("bookings").select("*, rooms(name)", { count: "exact" });

    const term = sanitizeSearch(search);
    if (term) {
      query = query.ilike("guest_name", `%${term}%`);
    }
    if (status) {
      query = query.eq("status", status);
    }
    if (paymentStatus) {
      query = query.eq("payment_status", paymentStatus);
    }

    const from = (page - 1) * limit;
    const { data, count, error } = await query
      .order("check_in", { ascending: false })
      .range(from, from + limit - 1);

    if (error) throw error;

    return { data, count };
  }
}
