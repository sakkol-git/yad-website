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
