import { currentHref, matchOption, parsePage, parsePageSize } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { Metadata } from "next";
import { getVolunteerRequestsAction } from "@/server/actions/volunteer.actions";
import { VOLUNTEER_STATUSES } from "@/server/validators/volunteer.schema";
import { VolunteersTable } from "./VolunteersTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata: Metadata = { title: "Volunteers" };

export default async function AdminVolunteersPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const status = matchOption(searchParams.status, VOLUNTEER_STATUSES);

  const result = await getVolunteerRequestsAction({ page, limit: size, search, status });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Volunteers"
        description="People who asked to volunteer at an event. Approve or decline each request."
      />
      {result.success && result.data ? (
        <VolunteersTable
          initialData={result.data.data ?? []}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status)}
        />
      ) : (
        <LoadError
          what="Volunteer requests"
          retryHref={currentHref("/admin/volunteers", searchParams)}
        />
      )}
    </AdminPageLayout>
  );
}
