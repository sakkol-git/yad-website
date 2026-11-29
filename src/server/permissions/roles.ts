/**
 * Who may do what:
 *  - admin: everything.
 *  - manager: content (members, programs, events, partners) and read-only
 *    dashboard, donations and bookings.
 *  - user: no staff access; the member portal is retired.
 */
export const STAFF_ROLES = ["admin", "manager"] as const;

export function isStaff(role: string | null | undefined): boolean {
  return role === "admin" || role === "manager";
}

export function homePathFor(role: string | null | undefined): string {
  return isStaff(role) ? "/admin/dashboard" : "/";
}
