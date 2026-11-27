import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/shared/types/supabase";
import { BaseRepository } from "./base";
import { sanitizeSearch, type SortOrder } from "@/lib/query";
import { PAYMENT_METHOD_GROUPS, type PaymentMethodGroup } from "@/shared/constants/payment-methods";

type Donation = Database["public"]["Tables"]["donations"]["Row"];

/** Columns staff can sort the donations table by. */
export const DONATION_SORT_COLUMNS = ["created_at", "amount"] as const;
export type DonationSortColumn = (typeof DONATION_SORT_COLUMNS)[number];

export const DONATION_STATUSES: readonly Donation["status"][] = [
  "Draft",
  "Pending Payment",
  "Processing",
  "Completed",
  "Failed",
  "Refunded",
];

export class DonationsRepository extends BaseRepository<"donations"> {
  constructor() {
    super("donations");
  }

  async getPaginated(
    supabase: SupabaseClient<Database>,
    page: number = 1,
    limit: number = 10,
    search?: string,
    status?: Donation["status"],
    method?: PaymentMethodGroup,
    sort: SortOrder<DonationSortColumn> = { column: "created_at", ascending: false },
  ) {
    let query = supabase.from("donations").select("*", { count: "exact" });

    const term = sanitizeSearch(search);
    if (term) {
      query = query.ilike("donor_name", `%${term}%`);
    }
    if (status) {
      query = query.eq("status", status);
    }
    if (method) {
      query = query.in("method", [...PAYMENT_METHOD_GROUPS[method].values] as never[]);
    }

    const from = (page - 1) * limit;
    const { data, count, error } = await query
      .order(sort.column, { ascending: sort.ascending })
      .range(from, from + limit - 1);

    if (error) throw error;

    return { data, count };
  }
}
