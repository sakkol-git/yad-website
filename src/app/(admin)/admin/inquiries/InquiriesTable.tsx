"use client";

import { useState } from "react";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { updateInquiryStatusAction } from "@/server/actions/inquiry.actions";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { useStatusChange } from "@/shared/hooks/useStatusChange";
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
import { formatDate, formatDateTime, sentenceCase as sentence } from "@/shared/lib/format";

interface Inquiry {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  interest: string;
  message?: string;
  status: "Pending" | "Reviewed" | "Contacted" | "Closed";
  created_at: string;
}

type Status = Inquiry["status"];
const STATUSES: Status[] = ["Pending", "Reviewed", "Contacted", "Closed"];
const STATUS_OPTIONS = STATUSES.map((value) => ({ value, label: value }));
const NEXT: Partial<Record<Status, { status: Status; label: string }>> = {
  Pending: { status: "Reviewed", label: "Mark as reviewed" },
  Reviewed: { status: "Contacted", label: "Mark as contacted" },
  Contacted: { status: "Closed", label: "Mark as closed" },
};

const nameOf = (row: Inquiry) => `${row.first_name} ${row.last_name}`.trim();

export function InquiriesTable({
  initialData,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  initialData: Inquiry[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const status = useStatusChange<Inquiry>((id, next) =>
    updateInquiryStatusAction({ id, status: next as Status }),
  );
  const [reading, setReading] = useState<Inquiry | null>(null);
  const readingNext = reading ? NEXT[status.statusOf(reading) as Status] : undefined;

  const columns: ColumnDef<Inquiry>[] = [
    {
      id: "name",
      header: "Name",
      cell: (row) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{nameOf(row)}</p>
          <p className="text-xs text-on-surface-variant">{row.email}</p>
        </div>
      ),
    },
    { id: "interest", header: "Interested in", cell: (row) => sentence(row.interest) },
    {
      id: "message",
      header: "Message",
      cell: (row) =>
        row.message ? (
          <p className="line-clamp-2 max-w-[18rem]">{row.message}</p>
        ) : (
          <span className="text-on-surface-variant">No message</span>
        ),
    },
    { id: "submitted", header: "Sent", cell: (row) => formatDate(row.created_at) },
    {
      id: "status",
      header: "Status",
      cell: (row) => <StatusBadge domain="inquiry" value={status.statusOf(row)} />,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (row) => {
        const current = status.statusOf(row);
        return (
          <RowActions
            name={nameOf(row)}
            disabled={status.pendingId === row.id}
            primary={{
              label: "Read",
              onClick: () => setReading(row),
              ariaLabel: `Read message from ${nameOf(row)}`,
            }}
            groups={[
              {
                label: "Set status",
                items: STATUSES.map((value) => ({
                  label: value,
                  checked: value === current,
                  onSelect: () => status.change(row, value),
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
        label="Inquiries"
        noun="inquiries"
        columns={columns}
        data={initialData}
        keyExtractor={(row) => row.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setReading}
        rowClassName={status.rowClassName}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search inquiries"
            searchPlaceholder="Search by name or email"
            filters={[
              {
                param: "status",
                label: "Inquiry status",
                allLabel: "All statuses",
                options: STATUS_OPTIONS,
              },
            ]}
          />
        }
        empty={{ title: "No inquiries yet." }}
        noResults={{ title: "No inquiries match these filters." }}
      />

      <Dialog open={!!reading} onOpenChange={(open) => !open && setReading(null)}>
        <DialogContent size="md">
          {reading && (
            <>
              <DialogHeader>
                <DialogTitle>Message from {nameOf(reading)}</DialogTitle>
                <DialogDescription>
                  Sent {formatDateTime(reading.created_at)} from {reading.email}
                </DialogDescription>
              </DialogHeader>
              <DialogBody className="space-y-4">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                  <dt className="text-on-surface-variant">Interested in</dt>
                  <dd>{sentence(reading.interest)}</dd>
                  <dt className="text-on-surface-variant">Status</dt>
                  <dd>
                    <StatusBadge domain="inquiry" value={status.statusOf(reading)} />
                  </dd>
                </dl>
                <p className="max-w-prose whitespace-pre-wrap leading-relaxed">
                  {reading.message || "No message was written."}
                </p>
              </DialogBody>
              <DialogFooter>
                <Button asChild size="md" variant="neutral">
                  <a href={`mailto:${reading.email}`}>Reply by email</a>
                </Button>
                {readingNext && (
                  <Button
                    size="md"
                    variant="primary"
                    disabled={status.pendingId === reading.id}
                    onClick={() => {
                      void status.change(reading, readingNext.status);
                      setReading(null);
                    }}
                  >
                    {readingNext.label}
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
