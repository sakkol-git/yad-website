import { createClient } from "@/shared/lib/supabase/server";
import { BookingsRepository, BOOKING_SORT_COLUMNS } from "@/server/repositories/bookings";
import { getCurrentRole } from "@/server/permissions";
import { BOOKING_STATUSES } from "@/server/validators/booking.schema";
import { currentHref, matchOption, parsePage, parsePageSize, parseSort } from "@/lib/query";
import { BookingsTable, Booking } from "@/features/Entities/bookings/components/BookingsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { StatStrip } from "@/shared/components/admin/data/StatStrip";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { TIME_ZONE } from "@/shared/lib/format";

export const metadata = { title: "Bookings" };

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const supabase = await createClient();
  const role = await getCurrentRole(supabase);
  const params = await searchParams;
  const page = parsePage(params.page);
  const size = parsePageSize(params.size);
  const search = typeof params.search === "string" ? params.search : undefined;
  const status = matchOption(params.status, BOOKING_STATUSES);
  const paymentStatus = matchOption(params.paymentStatus, ["Pending", "Paid", "Refunded"] as const);
  const sort = parseSort(params, BOOKING_SORT_COLUMNS, { column: "check_in", ascending: false });

  const [result, roomsResult, allResult] = await Promise.all([
    new BookingsRepository()
      .getPaginated(supabase, page, size, search, status, paymentStatus, sort)
      .catch(() => null),
    supabase.from("rooms").select("id, name, capacity").neq("status", "Maintenance").order("name"),
    supabase.from("bookings").select("status, check_out"),
  ]);

  // Figures come from every booking, so they do not change while staff search.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());
  const all = allResult.data ?? [];
  const countOf = (value: string) => all.filter((b) => b.status === value).length;
  const leavingToday = all.filter(
    (b) => b.status === "Checked In" && b.check_out?.startsWith(today),
  ).length;

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Bookings"
        description="Homestay requests, from first message to check-out."
      />
      {!allResult.error && (
        <StatStrip
          label="Booking figures"
          stats={[
            {
              label: "New requests",
              value: countOf("Inquiry"),
              href: "/admin/bookings?status=Inquiry",
              needsAction: true,
            },
            {
              label: "In review",
              value: countOf("Availability Review"),
              href: "/admin/bookings?status=Availability+Review",
              needsAction: true,
            },
            ...(countOf("Pending Confirmation")
              ? [
                  {
                    label: "Payments to confirm",
                    value: countOf("Pending Confirmation"),
                    href: "/admin/bookings?status=Pending+Confirmation",
                    needsAction: true,
                  },
                ]
              : []),
            {
              label: "Arriving",
              value: countOf("Confirmed"),
              href: "/admin/bookings?status=Confirmed",
            },
            {
              label: "Staying now",
              value: countOf("Checked In"),
              href: "/admin/bookings?status=Checked+In",
            },
            { label: "Leaving today", value: leavingToday },
          ]}
        />
      )}
      {result ? (
        <BookingsTable
          bookings={(result.data as unknown as Booking[]) ?? []}
          count={result.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status || paymentStatus)}
          rooms={roomsResult.data ?? []}
          canManage={role === "admin"}
        />
      ) : (
        <LoadError what="Bookings" retryHref={currentHref("/admin/bookings", params)} />
      )}
    </AdminPageLayout>
  );
}
