import { createClient } from "@/shared/lib/supabase/server";
import {
  DonationsRepository,
  DONATION_SORT_COLUMNS,
  DONATION_STATUSES,
} from "@/server/repositories/donations";
import { getCurrentRole } from "@/server/permissions";
import { currentHref, matchOption, parsePage, parsePageSize, parseSort } from "@/lib/query";
import { PAYMENT_METHOD_KEYS } from "@/shared/constants/payment-methods";
import { summarizeDonations } from "@/server/services/donation-metrics";
import { DonationsTable, Donation } from "@/features/Entities/donations/components/DonationsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { StatStrip } from "@/shared/components/admin/data/StatStrip";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { formatMoney } from "@/shared/lib/format";

export const metadata = { title: "Donations" };

export default async function DonationsPage({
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
  const status = matchOption(params.status, DONATION_STATUSES);
  const method = matchOption(params.method, PAYMENT_METHOD_KEYS);
  const sort = parseSort(params, DONATION_SORT_COLUMNS, { column: "created_at", ascending: false });

  // RLS limits these reads to staff.
  const [result, allResult] = await Promise.all([
    new DonationsRepository()
      .getPaginated(supabase, page, size, search, status, method, sort)
      .catch(() => null),
    supabase.from("donations").select("amount, status, method, created_at"),
  ]);

  const all = allResult.data ?? [];
  const metrics = summarizeDonations(all);
  const countOf = (value: string) => all.filter((d) => d.status === value).length;

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Donations"
        description="Every gift, from checkout to receipt. Bank and KHQR transfers need checking against the statement."
      />
      {!allResult.error && (
        <StatStrip
          label="Donation figures"
          stats={[
            { label: "Received this month", value: formatMoney(metrics.monthlyRevenue) },
            {
              label: "Transfers to verify",
              value: countOf("Processing"),
              href: "/admin/donations?status=Processing",
              needsAction: true,
            },
            {
              label: "Awaiting payment",
              value: countOf("Pending Payment"),
              href: "/admin/donations?status=Pending+Payment",
            },
            { label: "By card, all time", value: formatMoney(metrics.cardRevenue) },
            { label: "By KHQR, all time", value: formatMoney(metrics.khqrRevenue) },
          ]}
        />
      )}
      {result ? (
        <DonationsTable
          donations={(result.data as unknown as Donation[]) ?? []}
          count={result.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status || method)}
          canReview={role === "admin"}
        />
      ) : (
        <LoadError what="Donations" retryHref={currentHref("/admin/donations", params)} />
      )}
    </AdminPageLayout>
  );
}
