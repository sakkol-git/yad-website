"use client";

import React, { useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table";
import { EmptyState } from "@/shared/components/admin/data/EmptyState";
import { IconButton } from "@/shared/components/admin/ui/IconButton";
import { Button } from "./Button";
import { FormSelect } from "./FormSelect";
import { PAGE_SIZES } from "@/lib/query";
import { formatCount } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

export interface ColumnDef<T> {
  id?: string;
  header: string | React.ReactNode;
  accessorKey?: keyof T;
  cell?: (item: T) => React.ReactNode;
  enableHiding?: boolean;
  /** Numbers and row actions are right-aligned. */
  align?: "left" | "right";
  /** The `?sort=` value this column sorts by; the page must honour it. */
  sortKey?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  keyExtractor: (item: T) => string;
  /** Short form of `empty.title`. */
  emptyMessage?: string;
  /** Shown when there are no records at all: a title and the action that adds one. */
  empty?: { title: string; action?: React.ReactNode };
  /** Shown when a search or filter matches nothing; a "Clear filters" link is added. */
  noResults?: { title: string };
  isFiltered?: boolean;
  density?: "comfortable" | "compact";
  count?: number | null;
  page?: number;
  /** Rows per page. When given, staff can choose 10, 25 or 50 (the page must read `?size=`). */
  pageSize?: number;
  /** Plural noun for the footer: "Showing 1–10 of 134 bookings". */
  noun?: string;
  /** Accessible name of the scroll area. */
  label?: string;
  /** Search and filters shown above the table, inside the same surface. */
  toolbar?: React.ReactNode;
  /** Opens a record when its row is clicked (buttons and links in the row still work). */
  onRowClick?: (item: T) => void;
  rowClassName?: (item: T) => string | undefined;
}

const INTERACTIVE = "a, button, input, select, textarea, label, [role='menuitem'], [role='menu']";

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  emptyMessage = "No records yet.",
  empty,
  noResults,
  isFiltered = false,
  density = "comfortable",
  count,
  page = 1,
  pageSize,
  noun = "results",
  label = "Results table",
  toolbar,
  onRowClick,
  rowClassName,
}: DataTableProps<T>) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  function hrefWith(updates: Record<string, string | null>) {
    const query = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null) query.delete(key);
      else query.set(key, value);
    }
    const text = query.toString();
    return text ? `?${text}` : (pathname ?? "?");
  }
  const pageHref = (nextPage: number) => hrefWith({ page: String(nextPage) });
  /** Keeps only how the table is shown (size and sort), dropping search and filters. */
  function clearFiltersHref() {
    const query = new URLSearchParams();
    for (const key of ["size", "sort", "dir"]) {
      const value = searchParams.get(key);
      if (value) query.set(key, value);
    }
    const text = query.toString();
    return text ? `?${text}` : (pathname ?? "?");
  }

  const size = pageSize ?? 10;
  const totalPages = count ? Math.max(1, Math.ceil(count / size)) : 1;
  const pageUnavailable = count != null && count > 0 && data.length === 0;

  const colsWithId = useMemo(
    () =>
      columns.map((col, i) => ({
        ...col,
        id: col.id || (typeof col.header === "string" ? col.header : `col-${i}`),
      })),
    [columns],
  );

  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({});
  const [showColumnToggle, setShowColumnToggle] = useState(false);
  const choicesId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hideable = colsWithId.filter((c, index) => index > 0 && c.enableHiding !== false);

  const activeColumns = colsWithId.filter(
    (col, index) => index === 0 || visibleColumns[col.id] !== false,
  );

  const currentSort = searchParams.get("sort");
  const currentDir = searchParams.get("dir") === "asc" ? "asc" : "desc";

  const emptyState = isFiltered ? (
    <EmptyState
      title={noResults?.title ?? "Nothing matches this search."}
      action={
        <Button asChild size="md" variant="neutral">
          <Link href={clearFiltersHref()}>Clear filters</Link>
        </Button>
      }
    />
  ) : (
    <EmptyState title={empty?.title ?? emptyMessage} action={empty?.action} />
  );

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-control border border-outline-variant bg-surface-container-lowest">
      {(toolbar || hideable.length > 1) && (
        <div className="flex flex-col gap-3 border-b border-outline-variant/60 p-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">{toolbar}</div>
          {hideable.length > 1 && (
            <div
              className="relative self-end sm:self-auto"
              onKeyDown={(event) => {
                if (showColumnToggle && event.key === "Escape") {
                  event.stopPropagation();
                  setShowColumnToggle(false);
                  toggleRef.current?.focus();
                }
              }}
            >
              <Button
                ref={toggleRef}
                type="button"
                size="md"
                variant="ghost"
                aria-controls={showColumnToggle ? choicesId : undefined}
                aria-expanded={showColumnToggle}
                onClick={() => setShowColumnToggle(!showColumnToggle)}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                  view_column
                </span>
                Columns
              </Button>
              {showColumnToggle && (
                <fieldset
                  id={choicesId}
                  className="motion-surface-in absolute right-0 top-full z-20 mt-1 w-56 rounded-control border border-outline-variant bg-surface-container-lowest p-2 shadow-md"
                >
                  <legend className="sr-only">Show columns</legend>
                  <p
                    aria-hidden="true"
                    className="px-2 pb-1 text-xs font-semibold text-on-surface-variant"
                  >
                    Show columns
                  </p>
                  {hideable.map((col) => (
                    <label
                      key={col.id}
                      className="flex min-h-11 md:min-h-9 cursor-pointer items-center gap-2 rounded-control px-2 text-sm text-on-surface hover:bg-surface-container-low"
                    >
                      <input
                        type="checkbox"
                        checked={visibleColumns[col.id] !== false}
                        onChange={() =>
                          setVisibleColumns((prev) => ({
                            ...prev,
                            [col.id]: prev[col.id] === false,
                          }))
                        }
                        className="size-4 accent-primary"
                      />
                      <span className="truncate">
                        {typeof col.header === "string" ? col.header : col.id}
                      </span>
                    </label>
                  ))}
                </fieldset>
              )}
            </div>
          )}
        </div>
      )}

      <Table
        scrollLabel={label}
        wrapperClassName="max-h-[min(72vh,52rem)]"
        className="border-separate border-spacing-0"
      >
        <TableHeader className="sticky top-0 z-10 border-0 bg-surface-container-low">
          <TableRow className="border-0 hover:bg-transparent">
            {activeColumns.map((col, index) => {
              const sorted = col.sortKey && currentSort === col.sortKey;
              return (
                <TableHead
                  key={col.id}
                  scope="col"
                  aria-sort={
                    sorted ? (currentDir === "asc" ? "ascending" : "descending") : undefined
                  }
                  className={cn(
                    "h-11 whitespace-nowrap border-b border-outline-variant/60 bg-surface-container-low px-4 text-xs font-semibold text-on-surface-variant",
                    col.align === "right" && "text-right",
                    index === 0 && "max-md:sticky max-md:left-0 max-md:z-[1]",
                  )}
                >
                  {col.sortKey ? (
                    <Link
                      href={hrefWith({
                        sort: col.sortKey,
                        dir: sorted && currentDir === "desc" ? "asc" : "desc",
                        page: null,
                      })}
                      scroll={false}
                      className={cn(
                        "-mx-1 inline-flex min-h-11 md:min-h-8 items-center gap-1 rounded-control px-1 hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        sorted && "text-on-surface",
                      )}
                    >
                      {col.header}
                      <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
                        {sorted
                          ? currentDir === "asc"
                            ? "arrow_upward"
                            : "arrow_downward"
                          : "unfold_more"}
                      </span>
                    </Link>
                  ) : (
                    col.header
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={Math.max(1, activeColumns.length)} className="p-0">
                {pageUnavailable ? (
                  <EmptyState
                    title="No results on this page."
                    action={
                      <Button asChild size="md" variant="neutral">
                        <Link href={pageHref(page > totalPages ? totalPages : 1)}>
                          Go to a results page
                        </Link>
                      </Button>
                    }
                  />
                ) : (
                  emptyState
                )}
              </TableCell>
            </TableRow>
          ) : (
            data.map((item) => (
              <TableRow
                key={keyExtractor(item)}
                onClick={
                  onRowClick
                    ? (event) => {
                        if ((event.target as HTMLElement).closest(INTERACTIVE)) return;
                        onRowClick(item);
                      }
                    : undefined
                }
                className={cn(
                  "group border-0 hover:bg-surface-container-low",
                  onRowClick && "cursor-pointer",
                  rowClassName?.(item),
                )}
              >
                {activeColumns.map((col, index) => (
                  <TableCell
                    key={col.id}
                    className={cn(
                      "border-b border-outline-variant/40 px-4 text-sm group-last:border-b-0",
                      density === "compact" ? "py-2" : "py-3",
                      col.align === "right" && "text-right tabular-nums",
                      index === 0 &&
                        "min-w-32 max-w-72 wrap-anywhere max-md:sticky max-md:left-0 max-md:z-[1] max-md:bg-surface-container-lowest max-md:group-hover:bg-surface-container-low",
                    )}
                  >
                    {col.cell
                      ? col.cell(item)
                      : col.accessorKey
                        ? String(item[col.accessorKey] ?? "—")
                        : null}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {count != null && count > 0 && data.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-outline-variant/60 px-4 py-3 text-sm text-on-surface-variant sm:flex-row">
          <p className="tabular-nums">
            Showing{" "}
            <span className="font-semibold text-on-surface">
              {formatCount((page - 1) * size + 1)}–
              {formatCount(Math.min((page - 1) * size + data.length, count))}
            </span>{" "}
            of <span className="font-semibold text-on-surface">{formatCount(count)}</span> {noun}
          </p>
          <div className="flex items-center gap-3">
            {pageSize !== undefined && (
              <label className="flex items-center gap-2 whitespace-nowrap">
                Rows per page
                <FormSelect
                  inputSize="md"
                  className="w-20"
                  value={String(size)}
                  onChange={(event) =>
                    router.push(hrefWith({ size: event.target.value, page: null }), {
                      scroll: false,
                    })
                  }
                >
                  {PAGE_SIZES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </FormSelect>
              </label>
            )}
            <nav aria-label="Results pages" className="flex items-center gap-1">
              {page > 1 ? (
                <IconButton icon="chevron_left" label="Previous page" href={pageHref(page - 1)} />
              ) : (
                <span aria-hidden="true" className="size-11 md:size-10" />
              )}
              <span aria-current="page" className="px-2 tabular-nums text-on-surface">
                Page {page} of {totalPages}
              </span>
              {page < totalPages ? (
                <IconButton icon="chevron_right" label="Next page" href={pageHref(page + 1)} />
              ) : (
                <span aria-hidden="true" className="size-11 md:size-10" />
              )}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
