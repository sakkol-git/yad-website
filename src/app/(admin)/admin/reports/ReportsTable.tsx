"use client";

import { useState } from "react";
import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { FilterBar } from "@/shared/components/admin/data/FilterBar";
import { RowActions } from "@/shared/components/admin/ui/RowActions";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { useCreateParam } from "@/shared/hooks/useUrlParams";
import { formatDate, formatFileSize } from "@/shared/lib/format";
import { Database } from "@/shared/types/supabase";
import { UploadForm } from "./components/UploadForm";
import { EditModal } from "./components/EditModal";
import { DeleteModal } from "./components/DeleteModal";

type Report = Database["public"]["Tables"]["annual_reports"]["Row"];

export function ReportsTable({
  reports,
  count,
  page,
  pageSize,
  isFiltered = false,
}: {
  reports: Report[];
  count: number;
  page: number;
  pageSize?: number;
  isFiltered?: boolean;
}) {
  const create = useCreateParam();
  const [editing, setEditing] = useState<Report | null>(null);
  const [deleting, setDeleting] = useState<Report | null>(null);

  const columns: ColumnDef<Report>[] = [
    { id: "title", header: "Title", cell: (r) => <span className="font-semibold">{r.title}</span> },
    { id: "year", header: "Year", align: "right", cell: (r) => r.year },
    {
      id: "size",
      header: "File size",
      align: "right",
      cell: (r) => formatFileSize(r.file_size_bytes),
    },
    { id: "uploaded", header: "Added", cell: (r) => formatDate(r.created_at) },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      enableHiding: false,
      cell: (r) => (
        <RowActions
          name={r.title}
          primary={
            r.file_url
              ? {
                  label: "View PDF",
                  href: r.file_url,
                  external: true,
                  ariaLabel: `View PDF for ${r.title} (opens in a new tab)`,
                }
              : undefined
          }
          items={[
            { label: "Edit details", onSelect: () => setEditing(r) },
            { label: "Delete report", tone: "danger", onSelect: () => setDeleting(r) },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <DataTable
        label="Reports"
        noun="reports"
        columns={columns}
        data={reports}
        keyExtractor={(r) => r.id}
        count={count}
        page={page}
        pageSize={pageSize}
        isFiltered={isFiltered}
        toolbar={
          <FilterBar bare searchLabel="Search reports" searchPlaceholder="Search by title" />
        }
        empty={{ title: "No reports yet.", action: <AddRecordButton label="Add report" /> }}
        noResults={{ title: "No reports match this search." }}
      />
      <UploadForm open={create.isOpen} onClose={create.close} />
      {editing && <EditModal key={editing.id} report={editing} onClose={() => setEditing(null)} />}
      {deleting && <DeleteModal report={deleting} onClose={() => setDeleting(null)} />}
    </>
  );
}
