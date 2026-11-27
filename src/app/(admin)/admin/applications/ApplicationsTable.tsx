"use client";

import { useState } from "react";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { Button } from "@/shared/components/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/Dialog";
import { updateApplicationStatusAction } from "@/server/actions/apply.actions";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { useStatusChange } from "@/shared/hooks/useStatusChange";
import { formatDate } from "@/shared/lib/format";
import { statusLabel } from "@/shared/lib/status";
import { Database } from "@/shared/types/supabase";

type Application = Database["public"]["Tables"]["student_applications"]["Row"];
type Status = Application["status"];

const STATUSES: Status[] = ["pending", "reviewed", "accepted", "rejected"];
const STATUS_OPTIONS = STATUSES.map((value) => ({ value, label: statusLabel(value) }));
const nameOf = (app: Application) => `${app.first_name} ${app.last_name}`.trim();

export function ApplicationsTable({
  applications,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  applications: Application[];
  count: number;
  page: number;
  pageSize: number;
  isFiltered?: boolean;
}) {
  const status = useStatusChange<Application>((id, newStatus) =>
    updateApplicationStatusAction({ id, newStatus: newStatus as Status }),
  );
  const [reading, setReading] = useState<Application | null>(null);

  const columns: ColumnDef<Application>[] = [
    {
      id: "applicant",
      header: "Applicant",
      cell: (app) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{nameOf(app)}</p>
          <p className="text-xs text-on-surface-variant">{app.email}</p>
          {app.phone && <p className="text-xs text-on-surface-variant">{app.phone}</p>}
        </div>
      ),
    },
    { id: "education", header: "Education", cell: (app) => app.education_level },
    {
      id: "date",
      header: "Applied",
      sortKey: "created_at",
      cell: (app) => formatDate(app.created_at),
    },
    {
      id: "status",
      header: "Status",
      cell: (app) => <StatusBadge domain="application" value={status.statusOf(app)} />,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (app) => {
        const current = status.statusOf(app);
        return (
          <RowActions
            name={nameOf(app)}
            disabled={status.pendingId === app.id}
            primary={{
              label: "Read essay",
              onClick: () => setReading(app),
              ariaLabel: `Read essay by ${nameOf(app)}`,
            }}
            groups={[
              {
                label: "Set status",
                items: STATUSES.map((value) => ({
                  label: statusLabel(value),
                  checked: value === current,
                  onSelect: () => status.change(app, value),
                })),
              },
            ]}
          />
        );
      },
    },
  ];

  const decide = (next: Status, message: string) => {
    if (!reading) return;
    void status.change(reading, next, message);
    setReading(null);
  };

  return (
    <>
      <DataTable
        label="Applications"
        noun="applications"
        columns={columns}
        data={applications}
        keyExtractor={(app) => app.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setReading}
        rowClassName={status.rowClassName}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search applications"
            searchPlaceholder="Search by name or email"
            filters={[
              {
                param: "status",
                label: "Application status",
                allLabel: "All statuses",
                options: STATUS_OPTIONS,
              },
            ]}
          />
        }
        empty={{ title: "No applications yet." }}
        noResults={{ title: "No applications match these filters." }}
      />

      <Dialog open={!!reading} onOpenChange={(open) => !open && setReading(null)}>
        <DialogContent size="lg">
          {reading && (
            <>
              <DialogHeader>
                <DialogTitle>Essay by {nameOf(reading)}</DialogTitle>
                <DialogDescription>
                  {reading.education_level}, applied {formatDate(reading.created_at)}
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <p className="max-w-prose whitespace-pre-wrap leading-relaxed">{reading.essay}</p>
              </DialogBody>
              <DialogFooter>
                <Button
                  size="md"
                  variant="danger-outline"
                  onClick={() => decide("rejected", "Application rejected")}
                >
                  Reject
                </Button>
                <Button
                  size="md"
                  variant="neutral"
                  onClick={() => decide("reviewed", "Marked as reviewed")}
                >
                  Mark as reviewed
                </Button>
                <Button
                  size="md"
                  variant="primary"
                  onClick={() => decide("accepted", "Application accepted")}
                >
                  Accept
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
