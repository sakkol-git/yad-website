import { createClient } from "@/shared/lib/supabase/server";
import { Suspense } from "react";
import { BookingsRepository } from "@/server/repositories/bookings";
import { getCurrentRole } from "@/server/permissions";
import { BOOKING_STATUSES } from "@/server/validators/booking.schema";
import { matchOption, parsePage } from "@/lib/query";
import { BookingsTable, Booking } from "@/features/Entities/bookings/components/BookingsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { StatCard } from "@/shared/components/admin/data/StatCard";
import { StatsGrid } from "@/shared/components/admin/data/StatsGrid";

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const repo = new BookingsRepository();

  const role = await getCurrentRole(supabase);

  const params = await searchParams;
  const page = parsePage(params.page);
  const search = typeof params.search === "string" ? params.search : undefined;
  const status = matchOption(params.status, BOOKING_STATUSES);
  const paymentStatus = matchOption(params.paymentStatus, ["Pending", "Paid", "Refunded"] as const);

  const { data: bookings, count } = await repo.getPaginated(
    supabase,
    page,
    10,
    search,
    status,
    paymentStatus,
  );

  const { data: rooms } = await supabase
    .from("rooms")
    .select("id, name, capacity")
    .neq("status", "Maintenance")
    .order("name");

  const { data: allBookings } = await supabase
    .from("bookings")
    .select("status, check_in, check_out");

  const metrics = {
    newInquiries: 0,
    pendingConfirmations: 0,
    upcomingArrivals: 0,
    currentGuests: 0,
    checkOutToday: 0,
  };

  const todayStr = new Date().toISOString().split("T")[0];

  if (allBookings) {
    allBookings.forEach((b) => {
      if (b.status === "Inquiry") metrics.newInquiries++;
      if (b.status === "Pending Confirmation") metrics.pendingConfirmations++;
      if (b.status === "Confirmed") metrics.upcomingArrivals++;
      if (b.status === "Checked In") metrics.currentGuests++;

      if (b.status === "Checked In" && b.check_out && b.check_out.startsWith(todayStr)) {
        metrics.checkOutToday++;
      }
    });
  }

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Booking Workflow"
        description="Manage reservations and track the guest lifecycle."
      />

      <StatsGrid>
        <StatCard
          title="New Inquiries"
          value={metrics.newInquiries}
          icon="inbox"
          colorVariant="primary"
        />
        <StatCard
          title="Pending Conf."
          value={metrics.pendingConfirmations}
          icon="hourglass_empty"
          colorVariant="warning"
        />
        <StatCard
          title="Upcoming Arrivals"
          value={metrics.upcomingArrivals}
          icon="flight_land"
          colorVariant="secondary"
        />
        <StatCard
          title="Current Guests"
          value={metrics.currentGuests}
          icon="hotel"
          colorVariant="tertiary"
        />
        <StatCard
          title="Check-Out Today"
          value={metrics.checkOutToday}
          icon="flight_takeoff"
          colorVariant="error"
        />
      </StatsGrid>

      <Suspense
        fallback={
          <div className="p-8 text-center text-on-surface-variant">Loading bookings...</div>
        }
      >
        <BookingsTable
          bookings={(bookings as unknown as Booking[]) || []}
          count={count}
          page={page}
          search={search}
          statusRaw={status}
          paymentStatusRaw={paymentStatus}
          rooms={rooms ?? []}
          canManage={role === "admin"}
        />
      </Suspense>
    </AdminPageLayout>
  );
}
