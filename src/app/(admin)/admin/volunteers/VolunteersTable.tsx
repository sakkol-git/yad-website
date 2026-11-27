"use client";

import { useState } from "react";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { updateVolunteerStatusAction } from "@/server/actions/volunteer.actions";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { useStatusChange } from "@/shared/hooks/useStatusChange";
import { formatDate } from "@/shared/lib/format";

interface Volunteer {
  id: string;
  userId: string;
  userEmail: string;
  eventId: string;
  eventTitle: string;
  status: "Pending" | "Approved" | "Rejected" | "Completed";
  createdAt: string;
}

type Status = Volunteer["status"];
const STATUSES: Status[] = ["Pending", "Approved", "Rejected", "Completed"];
const STATUS_OPTIONS = STATUSES.map((value) => ({ value, label: value }));

export function VolunteersTable({
  initialData,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  initialData: Volunteer[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const status = useStatusChange<Volunteer>((id, newStatus) =>
    updateVolunteerStatusAction({ id, newStatus: newStatus as Status }),
  );
  const [declining, setDeclining] = useState<Volunteer | null>(null);

  const columns: ColumnDef<Volunteer>[] = [
    {
      id: "applicant",
      header: "Volunteer",
      cell: (row) => <span className="font-semibold">{row.userEmail}</span>,
    },
    { id: "event", header: "Event", accessorKey: "eventTitle" },
    { id: "applied_on", header: "Asked on", cell: (row) => formatDate(row.createdAt) },
    {
      id: "status",
      header: "Status",
      cell: (row) => <StatusBadge domain="volunteer" value={status.statusOf(row)} />,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (row) => {
        const current = status.statusOf(row);
        const busy = status.pendingId === row.id;
        const primary =
          current === "Pending"
            ? {
                label: "Approve",
                onClick: () => status.change(row, "Approved", "Request approved"),
              }
            : current === "Approved"
              ? { label: "Mark as completed", onClick: () => status.change(row, "Completed") }
              : undefined;
        return (
          <RowActions
            name={row.userEmail}
            disabled={busy}
            primary={primary}
            items={
              current === "Pending"
                ? [{ label: "Decline request", tone: "danger", onSelect: () => setDeclining(row) }]
                : []
            }
            groups={[
              {
                label: "Set status",
                items: STATUSES.map((value) => ({
                  label: value,
                  checked: value === current,
                  onSelect: () =>
                    value === "Rejected" ? setDeclining(row) : status.change(row, value),
                })),
              },
            ]}
          />
        );
      },
    },
  ];

  return (
    <>
      <DataTable
        label="Volunteer requests"
        noun="requests"
        columns={columns}
        data={initialData}
        keyExtractor={(row) => row.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        rowClassName={status.rowClassName}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search volunteer requests"
            searchPlaceholder="Search by email or event"
            filters={[
              {
                param: "status",
                label: "Request status",
                allLabel: "All statuses",
                options: STATUS_OPTIONS,
              },
            ]}
          />
        }
        empty={{ title: "No volunteer requests yet." }}
        noResults={{ title: "No volunteer requests match these filters." }}
      />

      <ConfirmationDialog
        isOpen={!!declining}
        onClose={() => setDeclining(null)}
        onConfirm={() => {
          if (declining) void status.change(declining, "Rejected", "Request declined");
          setDeclining(null);
        }}
        title={`Decline ${declining?.userEmail ?? "this request"}?`}
        description={`The request to volunteer at ${declining?.eventTitle ?? "this event"} is marked as rejected.`}
        confirmText="Decline request"
        isDestructive
      />
    </>
  );
}
