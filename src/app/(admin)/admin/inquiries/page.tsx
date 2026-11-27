import { currentHref, matchOption, parsePage, parsePageSize } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { Metadata } from "next";
import { getInquiriesAction } from "@/server/actions/inquiry.actions";
import { INQUIRY_STATUSES } from "@/server/validators/inquiry.schema";
import { InquiriesTable } from "./InquiriesTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata: Metadata = { title: "Inquiries" };

export default async function AdminInquiriesPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const status = matchOption(searchParams.status, INQUIRY_STATUSES);

  const result = await getInquiriesAction({ page, pageSize: size, search, status });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Inquiries"
        description="Messages sent through the Get involved form. Reply, then mark each one."
      />
      {result.success && result.data ? (
        <InquiriesTable
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          initialData={(result.data.data ?? []) as any}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status)}
        />
      ) : (
        <LoadError what="Inquiries" retryHref={currentHref("/admin/inquiries", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
