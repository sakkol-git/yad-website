/** Reads a ?page= value; anything that isn't a positive integer becomes 1. */
export function parsePage(value: string | string[] | undefined): number {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(n) && n > 0 && n <= 100_000 ? n : 1;
}

/**
 * Makes free text safe to place inside a PostgREST filter: removes the characters
 * that delimit or nest `.or()` conditions and the `ilike` wildcards.
 */
export function sanitizeSearch(value: string | undefined): string | undefined {
  const cleaned = value
    ?.replace(/[,()"\\%*:{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
  return cleaned || undefined;
}

/** Returns the allowed value matching case-insensitively, else undefined. */
export function matchOption<T extends string>(
  value: string | string[] | undefined,
  allowed: readonly T[],
): T | undefined {
  if (typeof value !== "string") return undefined;
  return allowed.find((option) => option.toLowerCase() === value.toLowerCase());
}

export const PAGE_SIZES = [10, 25, 50] as const;
export type PageSize = (typeof PAGE_SIZES)[number];

/** Reads a ?size= value; only the offered page sizes are accepted. */
export function parsePageSize(value: string | string[] | undefined): PageSize {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return (PAGE_SIZES as readonly number[]).includes(n) ? (n as PageSize) : 10;
}

export interface SortOrder<C extends string = string> {
  column: C;
  ascending: boolean;
}

/**
 * Reads ?sort=&dir= against an allow-list of columns. Anything else falls back to the default order,
 * so a URL can never sort by a column the page did not offer.
 */
export function parseSort<C extends string>(
  params: { sort?: string | string[]; dir?: string | string[] },
  allowed: readonly C[],
  fallback: SortOrder<C>,
): SortOrder<C> {
  const column = matchOption(params.sort, allowed);
  if (!column) return fallback;
  const dir = Array.isArray(params.dir) ? params.dir[0] : params.dir;
  return { column, ascending: dir === "asc" };
}

/** The current query string (string values only), for "Try again" links that keep the same view. */
export function currentHref(
  path: string,
  params: Record<string, string | string[] | undefined>,
): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value) query.set(key, value);
  }
  const text = query.toString();
  return text ? `${path}?${text}` : path;
}
