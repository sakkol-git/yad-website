"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { BookingRowActions, type RoomOption } from "./BookingRowActions";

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
  search?: string;
  statusRaw?: string;
  paymentStatusRaw?: string;
  rooms: RoomOption[];
  canManage?: boolean;
}

export function BookingsTable({
  bookings,
  count,
  page,
  statusRaw,
  paymentStatusRaw,
  rooms,
  canManage,
}: BookingsTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search") || "";
  const [searchTerm, setSearchTerm] = useState(currentSearch);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== currentSearch) {
        const params = new URLSearchParams(searchParams);
        if (searchTerm) params.set("search", searchTerm);
        else params.delete("search");
        params.delete("page");
        router.push(`?${params.toString()}`);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, currentSearch, searchParams, router]);

  const handleStatusFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) params.set("status", e.target.value);
    else params.delete("status");
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handlePaymentFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) params.set("paymentStatus", e.target.value);
    else params.delete("paymentStatus");
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const columns: ColumnDef<Booking>[] = [
    {
      id: "guest",
      header: "Guest",
      cell: (row) => (
        <div>
          <p className="font-bold text-sm text-on-surface break-words">{row.guest_name}</p>
          {row.email && <p className="text-xs text-on-surface-variant">{row.email}</p>}
          {row.phone && <p className="text-xs text-on-surface-variant">{row.phone}</p>}
        </div>
      ),
    },
    {
      id: "room",
      header: "Room",
      cell: (row) => (
        <span className="text-on-surface-variant text-sm">{row.rooms?.name || "N/A"}</span>
      ),
    },
    {
      id: "dates",
      header: "Dates",
      cell: (row) => (
        <span className="text-on-surface-variant text-sm">
          {new Date(row.check_in).toLocaleDateString()} -{" "}
          {new Date(row.check_out).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: "amount_payment",
      header: "Amount & Payment",
      cell: (row) => (
        <div>
          <div className="font-bold text-on-surface">${row.amount}</div>
          <span
            className={`text-xs font-bold ${
              row.payment_status === "Paid" ? "text-secondary" : "text-error"
            }`}
          >
            {row.payment_status}
          </span>
          {row.reference_id && (
            <p className="text-xs font-mono text-on-surface-variant">Ref: {row.reference_id}</p>
          )}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      cell: (row) => {
        let colorClass = "bg-surface-variant text-on-surface-variant";
        if (row.status === "Checked In" || row.status === "Checked Out")
          colorClass = "bg-primary-container text-on-primary-container";
        else if (row.status === "Confirmed")
          colorClass = "bg-secondary-container text-on-secondary-container";
        else if (row.status === "Inquiry" || row.status === "Availability Review")
          colorClass = "bg-tertiary-container text-on-tertiary-container";
        else if (row.status === "Cancelled" || row.status === "No Show")
          colorClass = "bg-error-container text-error";

        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${colorClass}`}
          >
            {row.status}
          </span>
        );
      },
    },
    ...(canManage
      ? [
          {
            id: "actions",
            header: <div className="text-right">Actions</div>,
            enableHiding: false,
            cell: (row: Booking) => <BookingRowActions booking={row} rooms={rooms} />,
          },
        ]
      : []),
  ];

  const additionalFilters = (
    <div className="flex gap-3">
      <select
        className="py-2.5 pl-3 pr-8 bg-surface-container rounded-md border border-outline-variant/30 focus:ring-2 focus:ring-primary text-sm text-on-surface-variant cursor-pointer appearance-none shadow-sm"
        aria-label="Booking status"
        value={statusRaw || ""}
        onChange={handleStatusFilterChange}
      >
        <option value="">All Statuses</option>
        <option value="Inquiry">Inquiry</option>
        <option value="Availability Review">Availability Review</option>
        <option value="Pending Confirmation">Pending Confirmation</option>
        <option value="Reserved">Reserved</option>
        <option value="Payment Pending">Payment Pending</option>
        <option value="Confirmed">Confirmed</option>
        <option value="Checked In">Checked In</option>
        <option value="Checked Out">Checked Out</option>
        <option value="Cancelled">Cancelled</option>
        <option value="No Show">No Show</option>
      </select>
      <select
        className="py-2.5 pl-3 pr-8 bg-surface-container rounded-md border border-outline-variant/30 focus:ring-2 focus:ring-primary text-sm text-on-surface-variant cursor-pointer appearance-none shadow-sm"
        aria-label="Payment status"
        value={paymentStatusRaw || ""}
        onChange={handlePaymentFilterChange}
      >
        <option value="">Payment Status</option>
        <option value="Pending">Pending</option>
        <option value="Paid">Paid</option>
        <option value="Refunded">Refunded</option>
      </select>
    </div>
  );

  return (
    <div className="space-y-4">
      <FilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search guest names..."
      >
        {additionalFilters}
      </FilterBar>

      <DataTable
        columns={columns}
        data={bookings}
        keyExtractor={(row) => row.id}
        count={count}
        page={page}
        emptyMessage="No bookings found."
      />
    </div>
  );
}
