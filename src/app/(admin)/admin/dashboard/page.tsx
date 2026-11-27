import { AdminDashboard } from "@/features/Static/dashboard/components/AdminDashboard";
import { getDashboardMetrics } from "@/server/actions/dashboard.actions";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { TIME_ZONE } from "@/shared/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function AdminDashboardOverview() {
  const result = await getDashboardMetrics({});
  const today = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date());

  return (
    <AdminPageLayout>
      <AdminPageHeader title="Dashboard" description={today} />
      {result.success && result.data ? (
        <AdminDashboard data={result.data} />
      ) : (
        <LoadError what="The dashboard" retryHref="/admin/dashboard" />
      )}
    </AdminPageLayout>
  );
}
