"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { deleteProgramAction } from "@/server/actions/program.actions";
import { ProgramFormModal } from "./ProgramFormModal";
import { ConfirmationDialog } from "@/shared/components/admin/feedback/ConfirmationDialog";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { StatusBadge } from "@/shared/components/admin/data/StatusBadge";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import { formatCount, formatDate } from "@/shared/lib/format";

interface Program {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "Upcoming" | "Active" | "Completed" | "Archived";
  start_date: string;
  end_date?: string | null;
  beneficiaries_count: number;
  image_url?: string;
  created_at: string;
}

const STATUS_OPTIONS = ["Upcoming", "Active", "Completed", "Archived"].map((value) => ({
  value,
  label: value,
}));

export function ProgramsTable({
  initialData,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  initialData: Program[];
  count?: number | null;
  page?: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const router = useRouter();
  const create = useCreateParam();
  const [editing, setEditing] = useState<Program | null>(null);
  const [deleting, setDeleting] = useState<Program | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      const result = await deleteProgramAction({ id: deleting.id });
      if (!result.success) {
        toast.error(
          result.error || "Couldn't delete this program. Refresh the page and try again.",
        );
        return;
      }
      toast.success("Program deleted");
      setDeleting(null);
      router.refresh();
    } catch {
      toast.error("Couldn't delete this program. Check your connection and try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: ColumnDef<Program>[] = [
    {
      id: "title",
      header: "Program",
      cell: (row) => <span className="font-semibold">{row.title}</span>,
    },
    { id: "category", header: "Category", cell: (row) => row.category },
    {
      id: "status",
      header: "Status",
      cell: (row) => <StatusBadge domain="program" value={row.status} />,
    },
    {
      id: "start_date",
      header: "Starts",
      cell: (row) =>
        row.start_date ? (
          formatDate(row.start_date)
        ) : (
          <span className="text-on-surface-variant">—</span>
        ),
    },
    {
      id: "beneficiaries",
      header: "People reached",
      align: "right",
      cell: (row) => formatCount(row.beneficiaries_count),
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (row) => (
        <RowActions
          name={row.title}
          primary={{
            label: "Edit",
            onClick: () => setEditing(row),
            ariaLabel: `Edit ${row.title}`,
          }}
          items={[{ label: "Delete program", tone: "danger", onSelect: () => setDeleting(row) }]}
        />
      ),
    },
  ];

  const formOpen = create.isOpen || !!editing;

  return (
    <>
      <DataTable
        label="Programs"
        noun="programs"
        columns={columns}
        data={initialData}
        keyExtractor={(row) => row.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        onRowClick={setEditing}
        toolbar={
          <FilterBar
            bare
            searchLabel="Search programs"
            searchPlaceholder="Search by program title"
            filters={[
              {
                param: "status",
                label: "Program status",
                allLabel: "All statuses",
                options: STATUS_OPTIONS,
              },
            ]}
          />
        }
        empty={{ title: "No programs yet.", action: <AddRecordButton label="Add program" /> }}
        noResults={{ title: "No programs match these filters." }}
      />

      {formOpen && (
        <ProgramFormModal
          key={editing?.id ?? "new"}
          initialData={editing}
          onClose={() => (editing ? setEditing(null) : create.close())}
        />
      )}

      <ConfirmationDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title={`Delete ${deleting?.title ?? "this program"}?`}
        description="The program is removed from the website and from staff records. This can't be undone."
        confirmText="Delete program"
        pendingText="Deleting…"
        isDestructive
        isLoading={isDeleting}
      />
    </>
  );
}
