import { currentHref, parsePage, parsePageSize } from "@/lib/query";
import { getPartners } from "@/server/actions/partner.actions";
import { PartnersTable } from "@/features/Entities/partners/components/PartnersTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata = { title: "Partners" };

export default async function PartnersPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;

  const result = await getPartners({ page, limit: size, search });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Partners"
        description="Sponsors, NGOs and other organisations YAD works with."
        actions={<AddRecordButton label="Add partner" />}
      />
      {result.success && result.data ? (
        <PartnersTable
          partners={result.data.data}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!search}
        />
      ) : (
        <LoadError what="Partners" retryHref={currentHref("/admin/partners", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
