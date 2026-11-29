# Staff-only website access

Owner decision: remove public account controls and the member portal. The staff sign-in URL is
`/login`. Do not add it to public navigation.

- Desktop and mobile navigation show no login, registration, account or portal controls.
- `/login` is the only sign-in form. `/loing` and `/auth/login` redirect old bookmarks to it, retaining only
  safe admin return paths. Login and recovery pages remain excluded from indexing.
- Existing `admin` and `manager` accounts can sign in with email/password or Google. Other roles and
  missing/unreadable roles are rejected. A session created during a rejected login is signed out
  locally; staff authorization remains enforced separately by layouts and server actions.
- Public registration stays disabled. Google sign-in is available only on the staff login page.
  Its callback rejects non-staff accounts and clears their local session; it never grants a role.
  Staff roles continue to be managed by authorized administrators. Hosted Supabase provider
  settings are unchanged. If provider signups are enabled, Google may create an unprivileged auth
  account; this does not grant staff access or reopen the member portal.
- Google sign-in uses the existing Supabase OAuth/PKCE flow, a rate-limited server action and safe
  admin return paths. Staff can select the appropriate Google account. The hosted Google provider
  and callback allowlist must already be configured; a real Google login remains operator QA.
  See the [Supabase Google sign-in guide](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).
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
Browser tests cover public navigation at desktop/phone widths, `/login`, legacy redirects, disabled
registration/portal routes, keyboard focus and invalid-input handling.

Real staff credentials, hosted auth configuration, emailed recovery links and a signed-in staff
walkthrough require operator verification. Automated role checks use mocked provider responses;
public browser checks use a local read-only data fixture. No production data was changed during QA.

Local verification for the Google sign-in addition: route type generation, TypeScript, lint,
production build and 181 unit tests passed. The production browser suite passed 67 checks and
skipped 17 checks requiring real staff credentials. Desktop and phone layouts fit 375px and
1440px viewports. The browser test exercises the server action, PKCE authorization URL and verifier
cookie, intercepting the provider navigation before any real Google interaction. Network failure
recovery was checked separately. Dependency audit met the high-severity threshold; five existing
moderate findings remain in the Sentry tooling dependency tree.
