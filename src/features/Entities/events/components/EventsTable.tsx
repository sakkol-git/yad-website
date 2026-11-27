"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { EventFormModal } from "./EventFormModal";
import { deleteEvent } from "@/server/actions/event.actions";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import { formatCount, formatDate } from "@/shared/lib/format";

interface Event {
  id: string;
  name: string;
  description: string | null;
  venue: string | null;
  capacity: number | null;
  status: string;
  date?: string | null;
  time?: string | null;
}

const STATUS_OPTIONS = ["Upcoming", "Ongoing", "Completed", "Cancelled"].map((value) => ({
  value,
  label: value,
}));

export function EventsTable({
  events,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  events: Event[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const router = useRouter();
  const create = useCreateParam();
  const [editing, setEditing] = useState<Event | null>(null);
  const [deleting, setDeleting] = useState<Event | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      const result = await deleteEvent({ id: deleting.id });
      if (!result.success) {
        toast.error(result.error || "Couldn't delete this event. Refresh the page and try again.");
        return;
      }
      toast.success("Event deleted");
      setDeleting(null);
      router.refresh();
    } catch {
      toast.error("Couldn't delete this event. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  const muted = (text: string) => <span className="text-on-surface-variant">{text}</span>;

  const columns: ColumnDef<Event>[] = [
    {
      id: "name",
      header: "Event",
      cell: (event) => (
        <div className="space-y-0.5">
          <p className="font-semibold">{event.name}</p>
          {event.description && (
            <p className="line-clamp-1 max-w-[16rem] text-xs text-on-surface-variant">
              {event.description}
            </p>
          )}
        </div>
      ),
    },
    {
      id: "when",
      header: "Date and time",
      cell: (event) => (
        <div className="space-y-0.5">
          <p>{event.date ? formatDate(event.date) : muted("No date yet")}</p>
          {event.time && <p className="text-xs text-on-surface-variant">{event.time}</p>}
        </div>
      ),
    },
    { id: "venue", header: "Venue", cell: (event) => event.venue || muted("No venue yet") },
    {
      id: "capacity",
      header: "Places",
      align: "right",
      cell: (event) => (event.capacity ? formatCount(event.capacity) : muted("No limit")),
    },
    {
      id: "status",
      header: "Status",
      cell: (event) => <StatusBadge domain="event" value={event.status} />,
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (event) => (
        <RowActions
          name={event.name}
          primary={{
            label: "Edit",
            onClick: () => setEditing(event),
            ariaLabel: `Edit ${event.name}`,
          }}
          items={[{ label: "Delete event", tone: "danger", onSelect: () => setDeleting(event) }]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Events"
        noun="events"
        columns={columns}
        data={events}
        keyExtractor={(e) => e.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setEditing}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search events"
            searchPlaceholder="Search by event name"
            filters={[
              {
                param: "status",
                label: "Event status",
                allLabel: "All statuses",
                options: STATUS_OPTIONS,
              },
            ]}
          />
        }
        empty={{ title: "No events yet.", action: <AddRecordButton label="Add event" /> }}
        noResults={{ title: "No events match these filters." }}
      />

      <EventFormModal
        key={editing?.id ?? "new"}
        isOpen={create.isOpen || !!editing}
        mode={editing ? "edit" : "create"}
        initialData={editing}
        onClose={() => (editing ? setEditing(null) : create.close())}
      />

      <ConfirmationDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title={`Delete ${deleting?.name ?? "this event"}?`}
        description="The event is removed from the website and from staff records. This can't be undone."
        confirmText="Delete event"
        pendingText="Deleting…"
        isDestructive
        isLoading={isDeleting}
      />
    </>
  );
}
