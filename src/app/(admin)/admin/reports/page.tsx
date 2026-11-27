import { parsePage } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { createClient } from "@/shared/lib/supabase/server";
import { reportsService } from "@/server/services/reports.service";
import { ReportsTable } from "./ReportsTable";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin - Annual Reports | YAD Cambodia",
};

export default async function AdminReportsPage(props: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  await requireAdminPage();
  const supabase = await createClient();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const search = searchParams.search ?? undefined;
  const pageSize = 10;

  // A failure reaches the admin error boundary instead of looking like "no reports".
  const { data: reports, count } = await reportsService.getReports(supabase, {
    page,
    limit: pageSize,
    search,
  });
  const totalPages = Math.max(1, Math.ceil((count || 0) / pageSize));

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="font-headline-md text-headline-md text-primary">Annual Reports</h1>
        <p className="text-on-surface-variant mt-1">
          Manage public financial reports and impact documents.
        </p>
      </div>

      <div className="bg-surface-container-lowest border border-surface-variant/30 rounded-md shadow-sm">
        <ReportsTable initialReports={reports} currentPage={page} totalPages={totalPages} />
      </div>
    </div>
  );
}
