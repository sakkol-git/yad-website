"use client";

import { DataTable, ColumnDef } from "@/shared/components/ui/DataTable";
import { formatDateTime, sentenceCase as sentence } from "@/shared/lib/format";

export interface AuditEntry {
  id: string;
  who: string;
  action: string;
  entity: string;
  changes: unknown;
  created_at: string;
}

/** Changes as "field: value" lines rather than raw JSON. */
function Changes({ value }: { value: unknown }) {
  if (value === null || value === undefined)
    return <span className="text-on-surface-variant">—</span>;
  if (typeof value !== "object") return <span>{String(value)}</span>;
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length === 0) return <span className="text-on-surface-variant">—</span>;
  return (
    <dl className="grid max-w-md grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
      {entries.map(([key, item]) => (
        <div key={key} className="contents">
          <dt className="text-on-surface-variant">{sentence(key)}</dt>
          <dd className="break-all">
            {typeof item === "object" ? JSON.stringify(item) : String(item)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AuditTable({
  entries,
  count,
  page,
  pageSize,
}: {
  entries: AuditEntry[];
  count: number;
  page: number;
  pageSize: number;
}) {
  const columns: ColumnDef<AuditEntry>[] = [
    {
      id: "when",
      header: "When",
      cell: (e) => <span className="whitespace-nowrap">{formatDateTime(e.created_at)}</span>,
    },
    { id: "who", header: "Who", cell: (e) => e.who },
    { id: "action", header: "Action", cell: (e) => sentence(e.action) },
    { id: "area", header: "Area", cell: (e) => sentence(e.entity) },
    { id: "details", header: "Details", cell: (e) => <Changes value={e.changes} /> },
  ];
  return (
    <DataTable
      label="Audit log"
      noun="entries"
      density="compact"
      columns={columns}
      data={entries}
      keyExtractor={(e) => e.id}
      count={count}
      page={page}
      pageSize={pageSize}
      empty={{ title: "No changes have been recorded yet." }}
    />
  );
}
