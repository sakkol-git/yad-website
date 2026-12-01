/**
 * Who may do what:
 *  - admin: everything.
 *  - manager: content (members, programs, events, partners) and read-only
 *    dashboard, donations and bookings.
 *  - user: no staff access. Accounts keep this role after their access is removed.
 */
export const STAFF_ROLES = ["admin", "manager"] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export function isStaff(role: string | null | undefined): boolean {
  return role === "admin" || role === "manager";
}
