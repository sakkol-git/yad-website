"use client";

import React, { useState, useMemo, useId, useRef } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Columns3, Inbox } from "lucide-react";
import { useSearchParams } from "next/navigation";

export interface ColumnDef<T> {
  id?: string;
  header: string | React.ReactNode;
  accessorKey?: keyof T;
  cell?: (item: T) => React.ReactNode;
  enableHiding?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
  density?: "comfortable" | "compact";
  count?: number | null;
  page?: number;
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  emptyMessage = "Nothing here yet — check back soon.",
  density = "comfortable",
  count,
  page = 1,
}: DataTableProps<T>) {
  const searchParams = useSearchParams();
  function pageHref(nextPage: number) {
    const query = new URLSearchParams(searchParams.toString());
    query.set("page", String(nextPage));
    return `?${query}`;
  }

  const pageSize = 10;
  const totalPages = count ? Math.ceil(count / pageSize) : 1;
  const pageUnavailable = count != null && count > 0 && data.length === 0;

  // Derive an ID for each column for the visibility toggle
  const colsWithId = useMemo(() => {
    return columns.map((col, i) => ({
      ...col,
      id: col.id || (typeof col.header === "string" ? col.header : `col-${i}`),
    }));
  }, [columns]);

  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({});

  const [showColumnToggle, setShowColumnToggle] = useState(false);

  const choicesId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const toggleColumn = (id: string) => {
    setVisibleColumns((prev) => ({ ...prev, [id]: prev[id] === false }));
  };

  const activeColumns = colsWithId.filter(
    (col, index) => index === 0 || visibleColumns[col.id] !== false,
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <div
          className="relative"
          onKeyDown={(event) => {
            if (showColumnToggle && event.key === "Escape") {
              event.stopPropagation();
              setShowColumnToggle(false);
              toggleRef.current?.focus();
            }
          }}
        >
          <button
            ref={toggleRef}
            aria-controls={showColumnToggle ? choicesId : undefined}
            aria-expanded={showColumnToggle}
            onClick={() => setShowColumnToggle(!showColumnToggle)}
            className="flex min-h-11 items-center gap-2 px-3 py-1.5 text-sm font-medium text-on-surface border border-outline-variant/50 rounded-md bg-surface-container-lowest hover:bg-surface-container transition-colors shadow-sm"
          >
            <Columns3 aria-hidden="true" className="size-5" />
            Columns
          </button>

          {showColumnToggle && (
            <div
              id={choicesId}
              className="absolute right-0 top-full mt-2 w-48 bg-surface-container-lowest border border-outline-variant/30 rounded-md shadow-lg z-10 p-2 animate-in fade-in zoom-in-95"
            >
              <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 px-2">
                Toggle Columns
              </div>
              {colsWithId
                .filter((c, index) => index > 0 && c.enableHiding !== false)
                .map((col) => (
                  <label
                    key={col.id}
                    className="flex items-center gap-2 px-2 py-1.5 hover:bg-surface rounded-md cursor-pointer text-sm text-on-surface"
                  >
                    <input
                      type="checkbox"
                      checked={visibleColumns[col.id] !== false}
                      onChange={() => toggleColumn(col.id)}
                      className="rounded-md border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="truncate">
                      {typeof col.header === "string" ? col.header : col.id}
                    </span>
                  </label>
                ))}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-md border border-surface-variant/50 overflow-hidden bg-surface shadow-sm flex flex-col relative">
        <div className="overflow-x-auto">
          <Table scrollLabel="Results table">
            <TableHeader className="bg-surface-container-lowest sticky top-0 z-10 shadow-sm">
              <TableRow className="hover:bg-transparent">
                {activeColumns.map((col) => (
                  <TableHead
                    key={col.id}
                    scope="col"
                    className="font-bold text-on-surface-variant whitespace-nowrap"
                  >
                    {col.header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={Math.max(1, activeColumns.length)}
                    className="h-32 text-center"
                  >
                    <div className="flex flex-col items-center justify-center text-on-surface-variant">
                      <Inbox aria-hidden="true" className="mb-2 size-8 opacity-50" />
                      {pageUnavailable ? (
                        <>
                          <p>No results on this page.</p>
                          <Link
                            className="inline-flex min-h-11 items-center text-primary underline"
                            href={pageHref(page > totalPages ? totalPages : 1)}
                          >
                            Go to a results page
                          </Link>
                        </>
                      ) : (
                        <p>{emptyMessage}</p>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                data.map((item) => (
                  <TableRow
                    key={keyExtractor(item)}
                    className="hover:bg-surface-container-lowest/50 transition-colors"
                  >
                    {activeColumns.map((col, index) => (
                      <TableCell
                        key={col.id}
                        className={`${density === "compact" ? "sm:py-2" : ""} ${index === 0 ? "min-w-32 max-w-72 wrap-anywhere" : ""}`}
                      >
                        {col.cell
                          ? col.cell(item)
                          : col.accessorKey
                            ? String(item[col.accessorKey])
                            : null}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {count != null && count > 0 && data.length > 0 && (
          <div className="p-4 border-t border-surface-variant/30 flex flex-col sm:flex-row items-center justify-between bg-surface-bright text-on-surface-variant font-bold text-sm mt-auto gap-4">
            <div>
              Showing <span className="text-on-surface">{(page - 1) * pageSize + 1}</span> to{" "}
              <span className="text-on-surface">
                {Math.min((page - 1) * pageSize + data.length, count)}
              </span>{" "}
              of <span className="text-on-surface">{count}</span>
            </div>
            <nav aria-label="Results pages" className="flex items-center gap-2">
              {page > 1 && (
                <Link
                  aria-label="Previous page"
                  href={pageHref(page - 1)}
                  className="grid size-11 place-items-center rounded-control hover:bg-surface-container"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </Link>
              )}
              <span
                aria-current="page"
                className="rounded-control bg-secondary-container px-3 py-2 tabular-nums text-on-secondary-container"
              >
                Page {page} of {totalPages}
              </span>
              {page < totalPages && (
                <Link
                  aria-label="Next page"
                  href={pageHref(page + 1)}
                  className="grid size-11 place-items-center rounded-control hover:bg-surface-container"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
