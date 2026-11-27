# Admin portal baseline inventory (2026-11-27)

Step 1 of the admin UI consistency plan. Built from the code before the refactor.
Screenshots at 1440 and 390 for both roles still need a staff sign-in and Supabase settings, so they are
not in this folder yet. `tests/admin-pages.spec.ts` captures them once `E2E_STAFF_EMAIL` and
`E2E_STAFF_PASSWORD` are set.

## Pages and the shared parts they used

| Page         | Page frame               | Header                               | Table                      | Filter                               | Stats                         | Delete confirm     | Load failure     |
| ------------ | ------------------------ | ------------------------------------ | -------------------------- | ------------------------------------ | ----------------------------- | ------------------ | ---------------- |
| Dashboard    | AdminPageLayout          | own h2 "Welcome back, Admin."        | none                       | none                                 | 4 own cards with fixed trends | none               | text line        |
| Events       | AdminPageLayout          | AdminPageHeader "Events Management"  | DataTable                  | FilterBar                            | StatCard ×3 (filtered count)  | ConfirmationDialog | empty table      |
| Programs     | AdminPageLayout          | AdminPageHeader                      | DataTable                  | FilterBar                            | StatCard ×1                   | ConfirmationDialog | red text         |
| Applications | own `p-6` div            | own h1 "Student Applications"        | raw Table + Pagination     | none                                 | none                          | none               | none             |
| Reports      | own `p-6` div            | own h1 "Annual Reports"              | raw Table + Pagination     | none                                 | none                          | DeleteModal        | paragraph        |
| Donors       | own div `max-w-7xl`      | h1 inside DonorsTable                | DataTable                  | none                                 | none                          | `window.confirm`   | empty table      |
| Members      | own div `max-w-7xl`      | none (h1 inside MembersTable)        | DataTable                  | own search form                      | none                          | ConfirmationDialog | paragraph + link |
| Partners     | own div `max-w-7xl`      | h1 inside PartnersTable              | DataTable                  | none                                 | none                          | `window.confirm`   | paragraph        |
| Volunteers   | AdminPageLayout          | AdminPageHeader "Volunteer Requests" | DataTable                  | FilterBar (search ignored by server) | StatCard ×1                   | none               | red text         |
| Inquiries    | AdminPageLayout          | AdminPageHeader                      | DataTable                  | FilterBar (search ignored by server) | StatCard ×1                   | none               | red text         |
| Users        | AdminPageLayout          | AdminPageHeader "User Management"    | DataTable                  | FilterBar                            | StatCard ×2                   | ConfirmationDialog | bare div         |
| Donations    | AdminPageLayout          | AdminPageHeader "Donation Workflow"  | DataTable                  | FilterBar + 2 raw selects            | StatCard ×4                   | `window.confirm`   | empty table      |
| Bookings     | AdminPageLayout          | AdminPageHeader "Booking Workflow"   | DataTable                  | FilterBar + 2 raw selects            | StatCard ×5                   | `window.confirm`   | empty table      |
| Homestays    | own div `max-w-[1280px]` | own h1 36–48px                       | raw `<table>` + own pager  | own search + select                  | none                          | none               | throws           |
| Audit log    | AdminPageLayout          | AdminPageHeader                      | raw `<table>` + text links | none                                 | none                          | none               | throws           |

## Hard-coded or wrong values

- `AdminDashboard.tsx`: trend chips "+12%", "0%", "+5.4%"; "Storage Quota 68%"; "Last synced 2 mins ago";
  "All systems operational"; an always-pulsing dot on "Approvals".
- "Pending Homestays" counts bookings in Inquiry / Pending Confirmation, and "Approvals" links to Homestays.
- Quick actions link managers to admin-only Donors and Homestays.
- Events "Total Events" uses the filtered count.

## Motion

`animate-fade-in` (undefined), `animate-in` / `fade-in` / `zoom-in-95` / `slide-in-*` (undefined, no plugin),
`hover:-translate-y-1` (StatCard, dashboard cards), `scale-110` (sidebar icons), `hover:scale-105` (add buttons),
`group-hover:-translate-y-1` (quick actions), `animate-pulse` (approvals dot).

## All-caps labels

`kicker-label` on every Button size; sidebar group headings; "Toggle Columns"; `toUpperCase()` on statuses in
Applications, Programs, Inquiries; `uppercase tracking-wider` badges in Events, Members, Donors, Partners, Users;
the donation method on the dashboard.

## Browser confirms

`DonorsTable.tsx`, `PartnersTable.tsx`, `DonationRowActions.tsx`, `BookingRowActions.tsx`.

## Raw controls (admin scope, before)

About 20 `<button>`, 37 `<input>`, 10 `<select>`, 6 `<textarea>`, 2 raw `<table>` outside the Table primitive.
Icons from lucide in `DataTable`, `Dialog`, `Pagination`, `MembersTable`.

## Undefined tokens used

`ring`, `accent`, `muted-foreground` (Dialog close button), `shadow-ambient` (SkeletonCard).
