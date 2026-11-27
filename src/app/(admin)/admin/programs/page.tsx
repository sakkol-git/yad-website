import { currentHref, matchOption, parsePage, parsePageSize } from "@/lib/query";
import { Metadata } from "next";
import { getProgramsAction } from "@/server/actions/program.actions";
import { ProgramsTable } from "./ProgramsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata: Metadata = { title: "Programs" };

const STATUSES = ["Upcoming", "Active", "Completed", "Archived"] as const;

export default async function AdminProgramsPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const status = matchOption(searchParams.status, STATUSES);

  const result = await getProgramsAction({ page, limit: size, search, status });

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Programs"
        description="YAD's programs and the people they reach."
        actions={<AddRecordButton label="Add program" />}
      />
      {result.success && result.data ? (
        <ProgramsTable
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          initialData={(result.data.data ?? []) as any}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status)}
        />
      ) : (
        <LoadError what="Programs" retryHref={currentHref("/admin/programs", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
