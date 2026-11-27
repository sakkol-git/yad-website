"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

type Updates = Record<string, string | number | null | undefined>;

/** Reads and changes the query string, so filters, sorting and paging survive reloads and Back. */
export function useUrlParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const hrefWith = useCallback(
    (updates: Updates, { resetPage = true }: { resetPage?: boolean } = {}) => {
      const query = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === undefined || value === "") query.delete(key);
        else query.set(key, String(value));
      }
      if (resetPage) query.delete("page");
      const text = query.toString();
      return text ? `${pathname}?${text}` : pathname;
    },
    [pathname, searchParams],
  );

  const update = useCallback(
    (updates: Updates, options?: { resetPage?: boolean }) =>
      router.push(hrefWith(updates, options), { scroll: false }),
    [router, hrefWith],
  );

  return { searchParams, hrefWith, update };
}

/**
 * Create dialogs open from `?new=1`, so a page header, the dashboard or a link can open them.
 */
export function useCreateParam() {
  const { searchParams, update } = useUrlParams();
  const isOpen = searchParams.get("new") === "1";
  const close = useCallback(() => update({ new: null }, { resetPage: false }), [update]);
  return { isOpen, close };
}
