import { createClient } from "@/shared/lib/supabase/server";
import { RoomsRepository } from "@/server/repositories/rooms";
import { HomestaysTable, Room } from "@/features/Entities/homestays/components/HomestaysTable";
import { RoomFormButton } from "@/features/Entities/homestays/components/RoomFormButton";
import { getCurrentRole } from "@/server/permissions";
import { matchOption, parsePage } from "@/lib/query";

export default async function HomestaysPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const repo = new RoomsRepository();

  const role = await getCurrentRole(supabase);

  const params = await searchParams;
  const page = parsePage(params.page);
  const search = typeof params.search === "string" ? params.search : undefined;
  const status = matchOption(params.status, ["Available", "Occupied", "Maintenance"] as const);

  const { data: rooms, count } = await repo.getPaginated(supabase, page, 10, search, status);

  return (
    <div className="flex-1 p-4 md:p-12 max-w-[1280px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
        <div>
          <h1 className="text-[36px] md:text-[48px] font-bold leading-tight tracking-tight text-on-background mb-2">
            Homestay Management
          </h1>
          <p className="text-base text-on-surface-variant">
            Manage rooms, occupancy, and check-ins.
          </p>
        </div>
        {role === "admin" && <RoomFormButton />}
      </div>

      <HomestaysTable
        rooms={(rooms as unknown as Room[]) || []}
        count={count}
        page={page}
        search={search}
        statusRaw={status}
        canManage={role === "admin"}
      />
    </div>
  );
}
