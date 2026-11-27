"use client";

import React, { useEffect, useId, useState } from "react";
import { useUrlParams } from "@/shared/hooks/useUrlParams";
import { Button } from "@/shared/components/ui/Button";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { pluralize } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterDef {
  /** Query-string key, e.g. "status". */
  param: string;
  /** Accessible name, e.g. "Booking status". */
  label: string;
  /** First option, e.g. "All statuses". */
  allLabel: string;
  options: readonly FilterOption[];
}

interface FilterBarProps {
  /** Names the searchable fields: "Search partners by name or email". */
  searchPlaceholder?: string;
  /** Visually hidden label for the search field. */
  searchLabel?: string;
  /** Omit to hide the search field. */
  showSearch?: boolean;
  filters?: FilterDef[];
  /** Result count, shown as "12 bookings". */
  count?: number | null;
  noun?: { one: string; other?: string };
  /** Controlled mode (client-side filtering in the portal). Without it, search lives in `?search=`. */
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  /** Without a box, for use as the DataTable toolbar. */
  bare?: boolean;
  children?: React.ReactNode;
}

export function FilterBar({
  searchPlaceholder = "Search",
  searchLabel = "Search",
  showSearch = true,
  filters = [],
  count,
  noun,
  searchValue,
  onSearchChange,
  bare = false,
  children,
}: FilterBarProps) {
  const controlled = onSearchChange !== undefined;
  const { searchParams, update } = useUrlParams();
  const urlSearch = searchParams.get("search") ?? "";
  const [term, setTerm] = useState(controlled ? (searchValue ?? "") : urlSearch);
  const searchId = useId();

  // Keep the field in step when the URL changes elsewhere (Clear filters, Back).
  useEffect(() => {
    if (!controlled) setTerm(urlSearch);
  }, [controlled, urlSearch]);

  useEffect(() => {
    if (controlled || term === urlSearch) return;
    const timer = setTimeout(() => update({ search: term.trim() || null }), 400);
    return () => clearTimeout(timer);
  }, [controlled, term, urlSearch, update]);

  const activeParams = ["search", ...filters.map((filter) => filter.param)].filter((param) =>
    searchParams.get(param),
  );
  const isFiltered = !controlled && activeParams.length > 0;

  return (
    <div
      role="search"
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center",
        !bare &&
          "mb-4 rounded-control border border-outline-variant bg-surface-container-lowest p-3",
      )}
    >
      {showSearch && (
        <div className="min-w-0 sm:w-80">
          <label htmlFor={searchId} className="sr-only">
            {searchLabel}
          </label>
          <FormInput
            id={searchId}
            inputSize="md"
            type="search"
            icon="search"
            maxLength={200}
            value={controlled ? (searchValue ?? "") : term}
            onChange={(event) =>
              controlled ? onSearchChange(event.target.value) : setTerm(event.target.value)
            }
            placeholder={searchPlaceholder}
          />
        </div>
      )}

      {filters.map((filter) => (
        <div key={filter.param} className="sm:w-52">
          <label htmlFor={`${searchId}-${filter.param}`} className="sr-only">
            {filter.label}
          </label>
          <FormSelect
            id={`${searchId}-${filter.param}`}
            inputSize="md"
            value={searchParams.get(filter.param) ?? ""}
            onChange={(event) => update({ [filter.param]: event.target.value || null })}
          >
            <option value="">{filter.allLabel}</option>
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormSelect>
        </div>
      ))}

      {children}

      {isFiltered && (
        <Button
          type="button"
          size="md"
          variant="ghost"
          onClick={() => update(Object.fromEntries(activeParams.map((param) => [param, null])))}
        >
          Clear filters
        </Button>
      )}

      {count != null && noun && (
        <p role="status" className="text-sm text-on-surface-variant tabular-nums sm:ml-auto">
          {pluralize(count, noun.one, noun.other)}
        </p>
      )}
    </div>
  );
}
