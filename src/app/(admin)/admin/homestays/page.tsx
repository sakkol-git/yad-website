import { createClient } from "@/shared/lib/supabase/server";
import { RoomsRepository } from "@/server/repositories/rooms";
import { HomestaysTable, Room } from "@/features/Entities/homestays/components/HomestaysTable";
import { getCurrentRole } from "@/server/permissions";
import { currentHref, matchOption, parsePage, parsePageSize } from "@/lib/query";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata = { title: "Homestays" };

const STATUSES = ["Available", "Occupied", "Maintenance"] as const;

export default async function HomestaysPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const supabase = await createClient();
  const role = await getCurrentRole(supabase);
  const params = await searchParams;
  const page = parsePage(params.page);
  const size = parsePageSize(params.size);
  const search = typeof params.search === "string" ? params.search : undefined;
  const status = matchOption(params.status, STATUSES);
  const canManage = role === "admin";

  const result = await new RoomsRepository()
    .getPaginated(supabase, page, size, search, status)
    .catch(() => null);

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Homestays"
        description="Rooms guests can book, and whether each one is free."
        actions={canManage ? <AddRecordButton label="Add room" /> : undefined}
      />
      {result ? (
        <HomestaysTable
          rooms={(result.data as unknown as Room[]) ?? []}
          count={result.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status)}
          canManage={canManage}
        />
      ) : (
        <LoadError what="Rooms" retryHref={currentHref("/admin/homestays", params)} />
      )}
    </AdminPageLayout>
  );
}
