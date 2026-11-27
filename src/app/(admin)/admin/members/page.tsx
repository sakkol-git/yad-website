import { currentHref, matchOption, parsePage, parsePageSize } from "@/lib/query";
import { getMembers } from "@/server/actions/member.actions";
import { MembersTable } from "@/features/Entities/members/components/MembersTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata = { title: "Members" };

const TYPES = ["Founder", "Resident", "Alumni"] as const;
const STATUSES = ["Pending", "Active", "Inactive", "Archived"] as const;

export default async function MembersPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search =
    typeof searchParams.search === "string" ? searchParams.search.trim().slice(0, 200) : "";
  const role = matchOption(searchParams.type, TYPES);
  const status = matchOption(searchParams.status, STATUSES);

  const result = await getMembers({ page, limit: size, search: search || undefined, role, status });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Members"
        description="Founders, residents and alumni shown on the team pages."
        actions={<AddRecordButton label="Add member" />}
      />
      {result.success && result.data ? (
        <MembersTable
          members={result.data.data}
          count={result.data.count}
          page={page}
          pageSize={size}
          filtered={!!(search || role || status)}
        />
      ) : (
        <LoadError what="Members" retryHref={currentHref("/admin/members", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
