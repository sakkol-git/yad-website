/**
 * Display formatting for the staff portal. A fixed locale and time zone keep server and browser output the
 * same (no hydration mismatches) and show Cambodia time to every staff member.
 */
export const TIME_ZONE = "Asia/Phnom_Penh";
const DATE_LOCALE = "en-GB";
const NUMBER_LOCALE = "en-US";
const MISSING = "—";

type DateInput = string | number | Date | null | undefined;

function toDate(value: DateInput): Date | null {
  if (value === null || value === undefined || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

const dateFormatter = new Intl.DateTimeFormat(DATE_LOCALE, {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const dateTimeFormatter = new Intl.DateTimeFormat(DATE_LOCALE, {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: TIME_ZONE,
});

/** "27 Nov 2026" */
export function formatDate(value: DateInput, fallback = MISSING): string {
  const date = toDate(value);
  return date ? dateFormatter.format(date) : fallback;
}

/** "27 Nov 2026, 14:05" (Cambodia time) */
export function formatDateTime(value: DateInput, fallback = MISSING): string {
  const date = toDate(value);
  return date ? dateTimeFormatter.format(date) : fallback;
}

/** "3 Dec 2026 to 5 Dec 2026" */
export function formatDateRange(start: DateInput, end: DateInput): string {
  return `${formatDate(start)} to ${formatDate(end)}`;
}

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["second", 60],
  ["minute", 60],
  ["hour", 24],
  ["day", 7],
  ["week", 4.345],
  ["month", 12],
  ["year", Infinity],
];

/** "5 minutes ago", "yesterday", "in 3 days" */
export function formatRelative(value: DateInput, now: Date = new Date()): string {
  const date = toDate(value);
  if (!date) return MISSING;
  let amount = (date.getTime() - now.getTime()) / 1000;
  for (const [unit, size] of STEPS) {
    if (Math.abs(amount) < size) return relative.format(Math.round(amount), unit);
    amount /= size;
  }
  return formatDate(date);
}

export type Currency = "USD" | "KHR";

/** "$1,250.00" or "KHR 50,000" (riel has no minor unit in practice). */
export function formatMoney(
  amount: number | string | null | undefined,
  currency: string = "USD",
): string {
  const value = typeof amount === "string" ? Number(amount) : amount;
  if (value === null || value === undefined || Number.isNaN(value)) return MISSING;
  const code = currency.toUpperCase();
  try {
    return new Intl.NumberFormat(NUMBER_LOCALE, {
      style: "currency",
      currency: code,
      currencyDisplay: code === "USD" ? "narrowSymbol" : "code",
      minimumFractionDigits: code === "KHR" ? 0 : 2,
      maximumFractionDigits: code === "KHR" ? 0 : 2,
    }).format(value);
  } catch {
    return `${formatCount(value)} ${code}`;
  }
}

/** "1,234" */
export function formatCount(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return MISSING;
  return new Intl.NumberFormat(NUMBER_LOCALE).format(value);
}

/** "4.2 MB" */
export function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes) return MISSING;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** "1 booking" / "12 bookings" */
export function pluralize(count: number, one: string, other = `${one}s`): string {
  return `${formatCount(count)} ${count === 1 ? one : other}`;
}

/** "student_applications" → "Student applications"; "UPDATE_STATUS" → "Update status". */
export function sentenceCase(text: string | null | undefined): string {
  const words = (text ?? "").replace(/[_-]+/g, " ").trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
