import { parsePage } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { Metadata } from "next";
import { Suspense } from "react";
import { getInquiriesAction } from "@/server/actions/inquiry.actions";
import { InquiriesTable } from "./InquiriesTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { StatCard } from "@/shared/components/admin/data/StatCard";
import { StatsGrid } from "@/shared/components/admin/data/StatsGrid";

export const metadata: Metadata = {
  title: "Inquiries | YAD Admin",
};

export default async function AdminInquiriesPage(props: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  await requireAdminPage();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);

  const result = await getInquiriesAction({ page, pageSize: 10 });

  if (!result.success || !result.data) {
    return (
      <AdminPageLayout>
        <div className="p-8 text-center text-error">Failed to load inquiries. {result.error}</div>
      </AdminPageLayout>
    );
  }

  const inquiries = result.data.data || [];
  const count = result.data.count || 0;

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Inquiries"
        description="Review and respond to messages submitted via the QuickForm."
      />

      <StatsGrid>
        <StatCard title="Total Inquiries" value={count} icon="forum" colorVariant="primary" />
      </StatsGrid>

      <Suspense
        fallback={
          <div className="p-8 text-center text-on-surface-variant">Loading inquiries...</div>
        }
      >
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <InquiriesTable initialData={inquiries as any} count={count} page={page} />
      </Suspense>
    </AdminPageLayout>
  );
}
