import { currentHref, parsePage, parsePageSize } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { createClient } from "@/shared/lib/supabase/server";
import { reportsService } from "@/server/services/reports.service";
import { ReportsTable } from "./ReportsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Reports" };

export default async function AdminReportsPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const supabase = await createClient();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search =
    typeof searchParams.search === "string" ? searchParams.search.trim().slice(0, 200) : "";

  const result = await reportsService
    .getReports(supabase, { page, limit: size, search: search || undefined })
    .catch((error: unknown) => {
      console.error("[AdminReportsPage] Failed to fetch reports:", error);
      return null;
    });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Reports"
        description="Annual, financial and impact reports published on the website."
        actions={<AddRecordButton label="Add report" />}
      />
      {result ? (
        <ReportsTable
          reports={result.data}
          count={result.count ?? 0}
          page={page}
          pageSize={size}
          isFiltered={!!search}
        />
      ) : (
        <LoadError what="Reports" retryHref={currentHref("/admin/reports", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
