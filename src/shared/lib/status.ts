/**
 * One meaning per colour across the staff portal:
 * - success: done, good or active
 * - warning: waiting on staff (the only use of amber)
 * - info: scheduled, in progress, or waiting on someone else
 * - error: refused, failed or inactive member
 * - neutral: finished, closed, cancelled or inactive
 */
export type StatusTone = "success" | "warning" | "info" | "error" | "neutral";

export type StatusDomain =
  | "application"
  | "volunteer"
  | "inquiry"
  | "program"
  | "event"
  | "booking"
  | "payment"
  | "room"
  | "donor"
  | "donation"
  | "member"
  | "role";

const TONES: Record<StatusDomain, Record<string, StatusTone>> = {
  application: { pending: "warning", reviewed: "info", accepted: "success", rejected: "error" },
  volunteer: { pending: "warning", approved: "success", rejected: "error", completed: "neutral" },
  inquiry: { pending: "warning", reviewed: "info", contacted: "success", closed: "neutral" },
  program: { upcoming: "info", active: "success", completed: "neutral", archived: "neutral" },
  event: { upcoming: "info", ongoing: "success", completed: "neutral", cancelled: "neutral" },
  booking: {
    inquiry: "warning",
    "availability review": "warning",
    "payment pending": "info",
    "pending confirmation": "warning",
    reserved: "info",
    confirmed: "success",
    "checked in": "info",
    "checked out": "neutral",
    cancelled: "neutral",
    "no show": "error",
  },
  payment: { pending: "info", paid: "success", refunded: "neutral", failed: "error" },
  room: { available: "success", occupied: "info", maintenance: "neutral" },
  donor: { active: "success", inactive: "neutral", archived: "neutral" },
  donation: {
    draft: "neutral",
    "pending payment": "info",
    processing: "warning",
    completed: "success",
    failed: "error",
    refunded: "neutral",
  },
  member: { active: "success", pending: "warning", inactive: "error", archived: "neutral" },
  role: { admin: "info", manager: "info", user: "neutral" },
};

/** The tone for a status value; unknown values are neutral. */
export function statusTone(domain: StatusDomain, value: string | null | undefined): StatusTone {
  if (!value) return "neutral";
  return TONES[domain][value.trim().toLowerCase()] ?? "neutral";
}

/** Sentence-case label for a stored status ("Pending Confirmation" → "Pending confirmation"). */
export function statusLabel(value: string | null | undefined): string {
  if (!value) return "Not set";
  const text = value.trim().toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Every known value per domain, for tests and filter menus. */
export const STATUS_VALUES: Record<StatusDomain, string[]> = Object.fromEntries(
  Object.entries(TONES).map(([domain, map]) => [domain, Object.keys(map)]),
) as Record<StatusDomain, string[]>;
