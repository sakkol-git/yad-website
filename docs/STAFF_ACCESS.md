# Staff-only website access

Owner decision: remove public account controls and the member portal. The staff sign-in URL is
`/loing` (this spelling is intentional). Do not add it to public navigation.

- Desktop and mobile navigation show no login, registration, account or portal controls.
- `/loing` is the only sign-in form. `/auth/login` redirects old bookmarks to it, retaining only
  safe admin return paths. Login and recovery pages remain excluded from indexing.
- Existing `admin` and `manager` accounts can sign in with email and password. Other roles and
  missing/unreadable roles are rejected. A session created during a rejected login is signed out
  locally; staff authorization remains enforced separately by layouts and server actions.
- Public registration and the Google sign-in/registration action are disabled. Staff accounts and
  roles continue to be managed by authorized administrators. This change does not modify hosted
  Supabase provider settings or delete existing accounts.
- Staff password recovery keeps `/auth/forgot-password`, `/auth/callback` and
  `/auth/reset-password`. Callback and password-update handlers verify staff status. Recovery email
  requests keep their generic response to avoid revealing which email addresses have accounts.
- All `/portal` routes return to `/`. Retired portal actions reject stale clients before reading or
  changing records. Existing bookings, donations and volunteer records remain intact for staff.
- Booking-payment confirmation now links to Contact instead of the retired member dashboard.
- The public layout no longer loads the account-state provider. Staff pages use their existing
  server-validated session and role checks.

## Verification

The local checks cover allowed admin/manager login, denied non-staff/missing roles, failed role
reads, local session cleanup, retired registration/portal actions, recovery callbacks, password
updates, safe admin redirects, refresh-cookie preservation and redirect-loop prevention.
Browser tests cover public navigation at desktop/phone widths, `/loing`, legacy redirects, disabled
registration/portal routes, keyboard focus and invalid-input handling.

Real staff credentials, hosted auth configuration, emailed recovery links and a signed-in staff
walkthrough require operator verification. Automated role checks use mocked provider responses;
public browser checks use a local read-only data fixture. No production data was changed during QA.

Local verification for this change: route type generation, TypeScript, lint, production build and
166 unit tests passed. The production browser suite passed 66 checks and skipped 17 checks requiring
real staff credentials. Desktop and phone screenshots were reviewed; the home and staff login pages
fit 375px, 1024px and 1440px viewports. Login Lighthouse runs scored 100 for performance and
accessibility on mobile and desktop. Several optional home-page Lighthouse runs failed to paint
content, so no complete home-page Lighthouse result is claimed.
