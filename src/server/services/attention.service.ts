import type { SupabaseClient } from "@supabase/supabase-js";
import type { AttentionCounts } from "@/shared/components/admin/nav";

const NONE: AttentionCounts = {
  applications: 0,
  volunteers: 0,
  inquiries: 0,
  bookingRequests: 0,
  bookingsInReview: 0,
  bookingPayments: 0,
  transfers: 0,
};

/**
 * Counts the work that waits on an administrator. Only administrators can approve applications,
 * volunteers, bookings and transfers, so managers get zeros rather than work they cannot act on.
 * Call with a service-role client after the caller's role has been checked.
 */
export async function getAttentionCounts(
  admin: SupabaseClient,
  role: string,
): Promise<AttentionCounts> {
  if (role !== "admin") return NONE;

  const count = (table: string, column: string, value: string) =>
    admin.from(table).select("id", { count: "exact", head: true }).eq(column, value);

  const results = await Promise.all([
    count("student_applications", "status", "pending"),
    count("event_volunteers", "status", "Pending"),
    count("inquiries", "status", "Pending"),
    count("bookings", "status", "Inquiry"),
    count("bookings", "status", "Availability Review"),
    count("bookings", "status", "Pending Confirmation"),
    count("donations", "status", "Processing"),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw failed.error;

  const [applications, volunteers, inquiries, requests, review, payments, transfers] = results.map(
    (result) => result.count ?? 0,
  );
  return {
    applications,
    volunteers,
    inquiries,
    bookingRequests: requests,
    bookingsInReview: review,
    bookingPayments: payments,
    transfers,
  };
}
