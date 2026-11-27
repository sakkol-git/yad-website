"use client";

import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { BookingRowActions, type RoomOption } from "./BookingRowActions";
import { BOOKING_STATUSES } from "@/server/validators/booking.schema";
import { formatDateRange, formatMoney } from "@/shared/lib/format";
import { statusLabel } from "@/shared/lib/status";

export interface Booking {
  id: string;
  guest_name: string;
  rooms?: { name: string } | null;
  check_in: string;
  check_out: string;
  amount: number;
  payment_status: string;
  status: string;
  email?: string | null;
  phone?: string | null;
  guests_count?: number | null;
  special_request?: string | null;
  reference_id?: string | null;
}

interface BookingsTableProps {
  bookings: Booking[];
  count: number | null;
  page: number;
  pageSize?: number;
  isFiltered?: boolean;
  rooms: RoomOption[];
  canManage?: boolean;
}

const STATUS_OPTIONS = BOOKING_STATUSES.map((value) => ({ value, label: statusLabel(value) }));
const PAYMENT_OPTIONS = ["Pending", "Paid", "Refunded"].map((value) => ({ value, label: value }));

export function BookingsTable({
  bookings,
  count,
  page,
  pageSize,
  isFiltered = false,
  rooms,
  canManage,
}: BookingsTableProps) {
  const columns: ColumnDef<Booking>[] = [
    {
      id: "guest",
      header: "Guest",
      cell: (row) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{row.guest_name}</p>
          {row.email && <p className="text-xs text-on-surface-variant">{row.email}</p>}
          {row.phone && <p className="text-xs text-on-surface-variant">{row.phone}</p>}
        </div>
      ),
    },
    {
      id: "room",
      header: "Room",
      cell: (row) =>
        row.rooms?.name ?? <span className="text-on-surface-variant">Not assigned</span>,
    },
    {
      id: "dates",
      header: "Dates",
      sortKey: "check_in",
      cell: (row) => (
        <span className="whitespace-nowrap">{formatDateRange(row.check_in, row.check_out)}</span>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      align: "right",
      sortKey: "amount",
      cell: (row) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{row.amount ? formatMoney(row.amount) : "—"}</p>
          {row.reference_id && (
            <p className="text-xs text-on-surface-variant">Ref. {row.reference_id}</p>
          )}
        </div>
      ),
    },
    {
      id: "payment",
      header: "Payment",
      cell: (row) => <StatusBadge domain="payment" value={row.payment_status} />,
    },
    {
      id: "status",
      header: "Status",
      cell: (row) => <StatusBadge domain="booking" value={row.status} />,
    },
    ...(canManage
      ? [
          {
            id: "actions",
            header: <span className="sr-only">Actions</span>,
            align: "right" as const,
            enableHiding: false,
            cell: (row: Booking) => <BookingRowActions booking={row} rooms={rooms} />,
          },
        ]
      : []),
  ];

  return (
    <DataTable
      label="Bookings"
      noun="bookings"
      columns={columns}
      data={bookings}
      keyExtractor={(row) => row.id}
      count={count}
      page={page}
      pageSize={pageSize}
      isFiltered={isFiltered}
      toolbar={
        <FilterBar
          bare
          searchLabel="Search bookings"
          searchPlaceholder="Search by guest name"
          filters={[
            {
              param: "status",
              label: "Booking status",
              allLabel: "All statuses",
              options: STATUS_OPTIONS,
            },
            {
              param: "paymentStatus",
              label: "Payment status",
              allLabel: "All payments",
              options: PAYMENT_OPTIONS,
            },
          ]}
        />
      }
      empty={{ title: "No bookings yet." }}
      noResults={{ title: "No bookings match these filters." }}
    />
  );
}
