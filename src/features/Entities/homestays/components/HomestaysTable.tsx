"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { RoomFormButton } from "./RoomFormButton";

export interface Room {
  id: string;
  name: string;
  capacity: number;
  status: "Available" | "Occupied" | "Maintenance" | string;
}

interface HomestaysTableProps {
  rooms: Room[];
  count: number | null;
  page: number;
  search?: string;
  statusRaw?: string;
  canManage?: boolean;
}

export function HomestaysTable({
  rooms,
  count,
  page,
  search,
  statusRaw,
  canManage,
}: HomestaysTableProps) {
  const totalPages = count ? Math.ceil(count / 10) : 1;
  const router = useRouter();
  const searchParams = useSearchParams();

  const setFilter = (key: "search" | "status", value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="bg-surface-container-lowest rounded-md shadow-sm border border-surface-variant/30 overflow-hidden">
      <div className="p-4 border-b border-surface-variant/30 flex flex-wrap gap-4 items-center justify-between bg-surface-bright">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              search
            </span>
            <input
              className="w-full pl-9 pr-3 py-2 bg-surface-container rounded-md border-none focus:ring-2 focus:ring-secondary text-sm placeholder-on-surface-variant/70"
              placeholder="Search rooms..."
              type="search"
              aria-label="Search rooms (press Enter)"
              defaultValue={search}
              onKeyDown={(e) => {
                if (e.key === "Enter") setFilter("search", e.currentTarget.value);
              }}
            />
          </div>
          <select
            className="py-2 pl-3 pr-8 bg-surface-container rounded-md border-none focus:ring-2 focus:ring-secondary text-sm text-on-surface-variant cursor-pointer"
            aria-label="Room status"
            defaultValue={statusRaw || ""}
            onChange={(e) => setFilter("status", e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px] text-sm">
          <thead>
            <tr className="bg-surface-container-low text-on-surface-variant font-bold text-sm border-b border-surface-variant/50">
              <th className="p-3 pl-6 font-medium">Room Name</th>
              <th className="p-3 font-medium">Capacity</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 pr-6 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-base text-on-background divide-y divide-surface-variant/30">
            {rooms && rooms.length > 0 ? (
              rooms.map((room) => (
                <tr
                  key={room.id}
                  className="hover:bg-surface-container-low/50 transition-colors group"
                >
                  <td className="p-3 pl-6">
                    <p className="font-bold text-sm text-on-background">{room.name}</p>
                  </td>
                  <td className="p-3 text-on-surface-variant text-sm">{room.capacity} Guests</td>
                  <td className="p-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        room.status === "Available"
                          ? "bg-primary-container text-on-primary-container"
                          : room.status === "Occupied"
                            ? "bg-error-container text-error"
                            : "bg-surface-variant text-on-surface-variant"
                      }`}
                    >
                      {room.status}
                    </span>
                  </td>
                  <td className="p-3 pr-6 text-right">
                    {canManage && <RoomFormButton room={room} />}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-6 text-center text-on-surface-variant">
                  No rooms found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {count !== null && count > 0 && (
        <div className="p-4 border-t border-surface-variant/30 flex items-center justify-between bg-surface-bright text-on-surface-variant font-bold text-sm text-sm">
          <div>
            Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, count)} of {count} rooms
          </div>
          <div className="flex gap-2 items-center">
            <Link
              href={`?page=${Math.max(1, page - 1)}`}
              className={`p-1 rounded-md hover:bg-surface-container transition-colors ${page === 1 ? "opacity-50 pointer-events-none" : ""}`}
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </Link>
            <div className="w-8 h-8 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
              {page}
            </div>
            {page + 1 <= totalPages && (
              <Link
                href={`?page=${Math.min(totalPages, page + 1)}`}
                className={`p-1 rounded-md hover:bg-surface-container transition-colors ${page >= totalPages ? "opacity-50 pointer-events-none" : ""}`}
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
