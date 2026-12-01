# Staff-only website access

Owner decision: remove public account controls and the member portal. The staff sign-in URL is
`/login`. Do not add it to public navigation.

- Desktop and mobile navigation show no login, registration, account or portal controls.
- `/login` is the only sign-in form. `/loing` and `/auth/login` redirect old bookmarks to it, retaining only
  safe admin return paths. Login and recovery pages remain excluded from indexing.
- Staff sign in with Google only. Any Google account works (Gmail or Google Workspace) once an
  administrator has added its email address. There are no passwords, registration or password reset.
- Only accounts with the `admin` or `manager` role are admitted. The callback rejects every other
  account and clears its local session; it never grants a role. Layouts and server actions check the
  role again on each request, so removing access takes effect immediately.
- `/auth/forgot-password` and `/auth/reset-password` redirect to `/login`; `/auth/register` redirects
  to `/`.
- Google sign-in uses the Supabase OAuth/PKCE flow, a rate-limited server action and safe admin return
  paths.
- All `/portal` routes return to `/`. Retired portal actions reject stale clients before reading or
  changing records. Existing bookings, donations and volunteer records remain intact for staff.
- Booking-payment confirmation now links to Contact instead of the retired member dashboard.
- The public layout no longer loads the account-state provider. Staff pages use their existing
  server-validated session and role checks.

## Managing staff

Administrators use **Admin > Users**.

- **Add user:** enter the Google account's email twice and choose Administrator or Manager. Type it as
  Google shows it, including any dots. The account is created without a password, and Supabase links
  the Google sign-in to it by email. "Never signed in" shows until the first sign-in.
- **Remove access:** sets the role to `user`. The account, audit history and volunteer records stay.
  Adding the same email again restores access.
- Adding an address that already has an account (for example an old public registration) first
  replaces that account's password with a random one that is not stored.
- Administrators cannot remove their own access, and the last administrator cannot be removed. Keep at
  least two administrators who have signed in successfully.

## Sessions and sign out

- Session cookies are `HttpOnly`, `SameSite=Lax` and, in production, `Secure` from the first sign-in.
  Every server-side Supabase client takes these settings from
  `src/shared/lib/supabase/session-cookies.ts`.
- Browser code cannot read the session. Anything that needs it, including **Sign out**, runs on the
  server. The browser Supabase client is used only for one-time upload links.
- **Sign out** ends the person's sessions on every device. If Supabase can't be reached, this browser
  is still signed out and the failure is logged. If the website itself can't be reached, the sidebar
  says the person is still signed in.
- There is no inactivity or maximum session length yet.

## Supabase settings and release order

The website hides password sign-in, but only Supabase settings can switch it off for direct API calls.

1. Before releasing, confirm that every administrator and manager has a Google account with exactly the
   same email, and that the Google provider and the `<site>/auth/callback` redirect are configured.
2. In a test Supabase project with **Allow new users to sign up** off and the **Email** provider off,
   add a user in the staff pages and sign in with that Google account. Also check that an address that
   was not added is refused. This combination has not been verified yet.
3. Release the website, then have each administrator sign in with Google.
4. Turn off new sign-ups and the Email provider in the production project.

## Restoring administrator access

If no administrator can sign in, use the Supabase dashboard. If the person has no account yet, create
one under Authentication > Users with their Google email and a long random password. Then run in the
SQL editor, replacing the address:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where lower(email) = lower('person@example.com')
on conflict (user_id) do update set role = 'admin';
```

The statement should affect exactly one row.

## Signed-in browser tests

Save a test staff session once, then pass its path to the tests. Google may refuse to sign in inside an
automated browser; the `--channel=chrome` option uses the installed Chrome. The file contains a live
session: keep it out of Git (`playwright/.auth/` is ignored).

```bash
npx playwright open --channel=chrome --save-storage=playwright/.auth/staff.json http://localhost:3000/login
```

```bash
E2E_STAFF_STORAGE_STATE=playwright/.auth/staff.json npm run test:e2e -- admin-pages
```

## Verification

Unit tests cover admin/manager admission, denied non-staff and missing roles, callback errors, safe
admin return paths, adding staff by email, replacing an older account's password, removing access and
the self and last-administrator safeguards. Provider responses are mocked. Browser tests cover the
Google-only sign-in page, its PKCE authorization request (intercepted before Google), and retired
account routes.

Local verification for Google-only sign-in (Node 26; CI uses Node 22): route type generation,
TypeScript, lint, 185 unit tests, a production build with placeholder provider settings and the
production dependency audit at the high threshold passed. The browser suite passed 66 checks and
skipped 17 that need a saved staff session. The sign-in page was reviewed at 375px and 1440px.

Session cookie and sign-out fix (Node 26): unit tests run the real Supabase libraries with stand-in
provider replies. Route type generation, TypeScript, lint, 189 unit tests, the dependency audit, the
production build and the browser suite (66 passed, 17 skipped) passed. Sign out was also exercised in
a browser against a local stand-in provider: after sign-in, after a token refresh, with an expired
token, during a provider failure, while offline and from the phone menu.

Still pending operator verification: a real sign-out after more than an hour signed in, a photo upload
by signed-in staff, a real Google sign-in, adding and removing a real staff account
(including an address with an older account), the Supabase settings above, and a signed-in walkthrough
of Admin > Users. No database migration was needed and no production data was changed.
