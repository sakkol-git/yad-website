import { createClient } from "@/shared/lib/supabase/server";
import { Suspense } from "react";
import { DonationsRepository, DONATION_STATUSES } from "@/server/repositories/donations";
import { getCurrentRole } from "@/server/permissions";
import { matchOption, parsePage } from "@/lib/query";
import { PAYMENT_METHOD_KEYS } from "@/shared/constants/payment-methods";
import { summarizeDonations } from "@/server/services/donation-metrics";
import { DonationsTable, Donation } from "@/features/Entities/donations/components/DonationsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { StatCard } from "@/shared/components/admin/data/StatCard";
import { StatsGrid } from "@/shared/components/admin/data/StatsGrid";

export default async function DonationsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const role = await getCurrentRole(supabase);

  const params = await searchParams;
  const page = parsePage(params.page);
  const search = typeof params.search === "string" ? params.search : undefined;
  const status = matchOption(params.status, DONATION_STATUSES);
  const method = matchOption(params.method, PAYMENT_METHOD_KEYS);

  // RLS limits these reads to staff.
  const { data: donations, count } = await new DonationsRepository().getPaginated(
    supabase,
    page,
    10,
    search,
    status,
    method,
  );

  const { data: allDonations } = await supabase
    .from("donations")
    .select("amount, status, method, created_at");

  const metrics = summarizeDonations(allDonations ?? []);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Donation Workflow"
        description="Track and report all incoming donations through the state machine lifecycle."
      />

      <StatsGrid>
        <StatCard
          title="Total Flow (Month)"
          value={formatCurrency(metrics.monthlyRevenue)}
          icon="calendar_month"
          colorVariant="primary"
        />
        <StatCard
          title="Pending"
          value={metrics.pendingCount}
          icon="pending_actions"
          colorVariant="warning"
        />
        <StatCard
          title="Card Revenue"
          value={formatCurrency(metrics.cardRevenue)}
          icon="credit_card"
          colorVariant="secondary"
        />
        <StatCard
          title="KHQR Revenue"
          value={formatCurrency(metrics.khqrRevenue)}
          icon="qr_code_scanner"
          colorVariant="tertiary"
        />
      </StatsGrid>

      <Suspense
        fallback={
          <div className="p-8 text-center text-on-surface-variant">Loading donations...</div>
        }
      >
        <DonationsTable
          donations={(donations as unknown as Donation[]) || []}
          count={count}
          page={page}
          search={search}
          statusRaw={status}
          methodRaw={method}
          canReview={role === "admin"}
        />
      </Suspense>
    </AdminPageLayout>
  );
}
