"use client";

import { useState } from "react";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import { pluralize } from "@/shared/lib/format";
import { RoomFormModal } from "./RoomFormModal";

export interface Room {
  id: string;
  name: string;
  capacity: number;
  status: "Available" | "Occupied" | "Maintenance" | string;
  photos?: { url: string; alt: string }[] | null;
}

const STATUS_OPTIONS = ["Available", "Occupied", "Maintenance"].map((value) => ({
  value,
  label: value,
}));

export function HomestaysTable({
  rooms,
  count,
  page,
  pageSize,
  isFiltered = false,
  canManage = false,
}: {
  rooms: Room[];
  count: number | null;
  page: number;
  pageSize?: number;
  isFiltered?: boolean;
  canManage?: boolean;
}) {
  const create = useCreateParam();
  const [editing, setEditing] = useState<Room | null>(null);

  const columns: ColumnDef<Room>[] = [
    {
      id: "name",
      header: "Room",
      cell: (room) => {
        const cover = room.photos?.[0];
        return (
          <span className="flex items-center gap-3">
            {cover ? (
              <img
                src={cover.url}
                alt=""
                className="size-10 shrink-0 rounded-control object-cover"
                loading="lazy"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-control bg-surface-container-low text-on-surface-variant material-symbols-outlined text-[20px]"
              >
                bed
              </span>
            )}
            <span>
              <span className="font-semibold">{room.name}</span>
              <span className="block text-xs text-on-surface-variant">
                {room.photos?.length
                  ? `${room.photos.length} photo${room.photos.length === 1 ? "" : "s"}`
                  : "No photos"}
              </span>
            </span>
          </span>
        );
      },
    },
    {
      id: "capacity",
      header: "Sleeps",
      align: "right",
      cell: (room) => pluralize(room.capacity, "guest"),
    },
    {
      id: "status",
      header: "Status",
      cell: (room) => <StatusBadge domain="room" value={room.status} />,
    },
    ...(canManage
      ? [
          {
            id: "actions",
            header: <span className="sr-only">Actions</span>,
            align: "right" as const,
            enableHiding: false,
            cell: (room: Room) => (
              <RowActions
                name={room.name}
                primary={{
                  label: "Edit",
                  onClick: () => setEditing(room),
                  ariaLabel: `Edit ${room.name}`,
                }}
              />
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <DataTable
        label="Rooms"
        noun="rooms"
        columns={columns}
        data={rooms}
        keyExtractor={(room) => room.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={canManage ? setEditing : undefined}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search rooms"
            searchPlaceholder="Search by room name"
            filters={[
              {
                param: "status",
                label: "Room status",
                allLabel: "All statuses",
                options: STATUS_OPTIONS,
              },
            ]}
          />
        }
        empty={{
          title: "No rooms yet.",
          action: canManage ? <AddRecordButton label="Add room" /> : undefined,
        }}
        noResults={{ title: "No rooms match these filters." }}
      />
      {canManage && (
        <RoomFormModal
          key={editing?.id ?? "new"}
          room={editing ?? undefined}
          open={create.isOpen || !!editing}
          onClose={() => (editing ? setEditing(null) : create.close())}
        />
      )}
    </>
  );
}
