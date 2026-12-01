import { currentHref, parsePage, parsePageSize } from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { getUsers } from "@/server/actions/user.actions";
import { UsersTable } from "@/features/Entities/users/components/UsersTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata = { title: "Users" };

export default async function UsersPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;

  const result = await getUsers({ page, limit: size, search });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Users"
        description="People who can sign in to the staff pages with Google, and what each one can reach."
        actions={<AddRecordButton label="Add user" />}
      />
      {result.success && result.data ? (
        <UsersTable
          users={result.data.data}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!search}
        />
      ) : (
        <LoadError what="Users" retryHref={currentHref("/admin/users", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
