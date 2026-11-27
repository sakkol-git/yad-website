import { currentHref, parsePage, parsePageSize } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { getDonors } from "@/server/actions/donor.actions";
import { DonorsTable } from "@/features/Entities/donations/components/DonorsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata = { title: "Donors" };

export default async function DonorsPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;

  const result = await getDonors({ page, limit: size, search });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Donors"
        description="People and organisations recognised as YAD donors on the website."
        actions={<AddRecordButton label="Add donor" />}
      />
      {result.success && result.data ? (
        <DonorsTable
          donors={result.data.data}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!search}
        />
      ) : (
        <LoadError what="Donors" retryHref={currentHref("/admin/donors", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
