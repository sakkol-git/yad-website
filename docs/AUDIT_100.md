# YAD website: 100 findings

Audit of commit `bad49ee`, 2026-11-27.

**Evidence tags**
- **[T]** tested: reproduced with a throwaway local Postgres built from `supabase/migrations`, or seen in command or build output.
- **[R]** read: found by reading the code or SQL.
- **[U]** unverified: likely, but needs confirmation.

**Schema caveat:** database results are against the repo's migrations. The live database was not checked. The tracked `openapi.json` snapshot (2026-06-30) has the same enum values and also lacks `student_applications`.

**Severity:** P0 fix now, P1 fix before launch, P2 improve.

## Status (2026-11-27, branch `fix/audit-p0-p2`)

The findings below describe commit `bad49ee`, so many links point to code that has since changed. **Nothing here has been applied to a live database or deployed.**

| Items | Status |
|---|---|
| 1–31 | Fixed. 1–2: local payment stays hidden until `LOCAL_PAYMENT_*` is set. 4: payment pages still show amount and masked identity to anyone with the link. |
| 32 | Types updated by hand and the stale snapshot removed. Regenerate types from the live database. |
| 33–40, 43–61, 63–67, 69–72, 74, 75, 77 | Fixed. 51 and part of 74 came from the parallel UX work. 67: 13 minor lint warnings remain. |
| 41 | Fixed: the added constants and the decorative chart are gone; only database counts are shown. |
| 42 | Partly: the 80/15/5 bar is removed. The unused `DonorCalculator` and financial charts are kept until approved figures exist. |
| 62 | Partly: sender is set by `EMAIL_FROM`. Domain verification is yours. |
| 68 | Partly: unit, browser and database tests run in CI. Signed-in journeys are untested. |
| 73 | Partly: public data is cached. Pages still render per request. |
| 76 | Partly: honeypot and rate limits. No CAPTCHA. |
| 78–80, 82–85, 87–89 | Fixed. |
| 81 | Open: the organisation needs to confirm its legal name. |
| 86 | Partly: smaller icon font axes; still a web font. |
| 90–95 | Fixed. |
| 96–99 | Partly: `any` remains in the base repository, role checks are repeated in places, and the Khmer i18n setup is kept. |
| 100 | Partly: snapshot, prompt files and default password removed. `.claude/skills` and `skills-lock.json` kept. |

Items 18 and 19 had a different cause than described for member types: the form validator was wrong, so the validator was changed and no enum values were added.

### Deploying these fixes

1. Check the live migration history. The two `20260624` files were renamed, so `supabase migration repair` may be needed.
2. Apply the migrations on staging first, then production.
3. Deploy the code in the same window. New code needs the new views and columns, and old code cannot read members, partners or donors after the lockdown.
   If `bookings_no_room_overlap NOT created` is reported, fix the overlapping bookings and re-run that migration.
4. Check for policies that only exist on the live database:

   ```sql
   SELECT tablename, policyname, cmd, roles FROM pg_policies
   WHERE schemaname = 'public' AND roles && ARRAY['anon', 'public']::name[];
   ```

## Corrections to the previous hardening commit

| Earlier claim or change | What is actually true | Item |
|---|---|---|
| Anonymous inserts removed by the new migration | `inquiries` is still open to anonymous inserts | 11 |
| Event sign-up restricted to own pending row | An older permissive policy still applies | 12 |
| Payment paths hardened | Two unauthenticated payment actions were missed | 3, 4 |
| Action errors no longer leak | It also hides intended user messages | 59 |
| CI made stricter | The new audit step fails today | 65 |
| Sentry sampling lowered | Sentry does not appear to be initialised at all | 61 |
| Validated env module added | Nothing imports it | 90 |

## A. Security and money (P0)

1. **[R] The KHQR code is a drawing.** Donors cannot pay with it. [KHQR.tsx](../src/app/payment/local/components/KHQR.tsx)
2. **[R] The bank account number is a placeholder, `000 123 456`.** Donors are told to transfer money to it. [BankAccountDetails.tsx](../src/app/payment/local/components/BankAccountDetails.tsx)
3. **[R] `submitGenericLocalPaymentAction` has no auth, validation, rate limit or status guard.** Anyone with an ID can move a `Completed` or `Refunded` record back to `Processing` or `Pending Confirmation`. [payment.actions.ts](../src/server/actions/payment.actions.ts)
4. **[R] Payment details are readable by ID.** `getPaymentTargetAction` returns name, email and amount to any caller, and `/payment/success?id=` shows the name. [payment.actions.ts](../src/server/actions/payment.actions.ts)
5. **[R] Open redirect in the auth callback.** `next=@evil.com` turns `${origin}${next}` into a URL on another host. [callback/route.ts](../src/app/auth/callback/route.ts)
6. **[R] Open redirect after login.** `redirectedFrom` goes straight into `router.push` and into the Google `next` value. [LoginForm.tsx](../src/features/Entities/auth/components/LoginForm.tsx)
7. **[T] `npm audit` reports 2 critical advisories, in `next` and `@sentry/nextjs`**, including a proxy bypass.
8. **[T] The same audit reports 8 high advisories**, including `zod`, `sharp` and `postcss`.
9. **[T] Anonymous users can read partners' contact person, email, phone and private notes.** [public_schema_alignment.sql](../supabase/migrations/20260610000002_public_schema_alignment.sql)
10. **[T] Anonymous users can read every member row, including `Pending` ones, with email.** [initial_schema.sql](../supabase/migrations/20260610000000_initial_schema.sql)
11. **[T] Anonymous users can still insert inquiries with any status.** The hardening migration dropped a differently named policy and left `Anyone can insert inquiries`.
12. **[T] Signed-in users can still choose their own volunteer status.** `Users insert own volunteer records` survives and checks only `user_id`.
13. **[T] Anonymous users can read public donors' email addresses.** [donors_schema.sql](../supabase/migrations/20260610000004_donors_schema.sql)
14. **[R] `SECURITY DEFINER` functions set no `search_path`** (`get_user_role`, `handle_new_user`).

## B. Broken against the database schema (P0)

15. **[T] Contact and quick forms cannot save.** They insert status `pending`; the enum is `Pending`. The later `ADD COLUMN IF NOT EXISTS status` does nothing.
16. **[T] Five contact topics are invalid.** The database allows only `fund`, `mentor` and `partner`. [contact.schema.ts](../src/server/validations/contact.schema.ts)
17. **[T] No migration creates `student_applications`.** The apply form and admin applications page depend on it.
18. **[T] Member types `Board`, `Executive`, `Volunteer` and `Staff` are rejected.** The enum is `Founder`, `Resident`, `Alumni`.
19. **[T] Only one member can have no email.** The action stores `""` in a unique column.
20. **[T] Program create and edit fail.** Status is lowercase, and `beneficiaries_count` and `image_url` do not exist. [program.schema.ts](../src/server/validators/program.schema.ts)
21. **[T] Event sign-up fails.** It inserts `pending`; the enum is `Pending`. The admin status update also lowercases the value.
22. **[R] A failed sign-up is silent.** The page ignores the action's result. [volunteer/page.tsx](<../src/app/(portal)/portal/volunteer/page.tsx>)
23. **[T] Donor status `Inactive` violates the check constraint**, which allows `Active` and `Archived`.
24. **[T] The dashboard selects `donations.first_name` and `last_name`, which do not exist.** The error is ignored, so recent donations show as empty.
25. **[T] `createInquiry` writes booking columns that do not exist** (`email`, `phone`, `guests_count` and others).
26. **[R] Admins see only public, active donors.** The list uses the session client and `donors` has no admin policy.
27. **[R] `audit_logs` has no insert policy**, so report and event audit entries written with the session client are dropped.
28. **[R] `auditLog` falls back to the string `"system"` for a UUID column.** [audit.actions.ts](../src/server/actions/audit.actions.ts)
29. **[T] `consolidated_20260611_updates.sql` fails** because the type already exists.
30. **[T] `rls-policies-and-indexes.sql` fails** on the missing `student_applications` table.
31. **[R] Two migrations share the version prefix `20260624`**, which can break the Supabase CLI.
32. **[T] The schema snapshot is stale.** `openapi.json` lacks `annual_reports`, `newsletter_subscribers` and `stripe_webhook_events`. Confirm they exist live and regenerate types.

## C. Business logic and workflows (P1)

33. **[R] The homestay booking form does nothing.** It has no submit handler or action. [BookingSection.tsx](../src/features/Entities/bookings/BookingSection.tsx)
34. **[R] Nothing in the app creates bookings.** `bookingsService` is never imported.
35. **[R] Staff cannot approve local payments.** No action calls the donation status update, so they stay `Processing`.
36. **[R] The booking workflow (approve, transition) has no action or UI.**
37. **[R] `donor_id` and `guest_id` are never written**, so the portal's donations and bookings are always empty.
38. **[R] The review step is hardcoded fake data** (`$50`, monthly, VISA) and links to `/donate/payment` and `/donate/success`, which do not exist. [ReviewSummary.tsx](../src/features/Entities/donations/components/ReviewSummary.tsx)
39. **[R] The "cover the 3% fee" box is checked by default and does nothing**; "Monthly" has no recurring billing.
40. **[R] Donors see `[INSERT NGO REGISTRATION NUMBER]`.** [donate/flow](../src/app/donate/flow/page.tsx)
41. **[R] Impact statistics are inflated by constants** (`+240`, `+10`, fixed `5` provinces). [impact.actions.ts](../src/server/actions/impact.actions.ts)
42. **[U] The 80/15/5 fund allocation is hardcoded.** Confirm it matches audited accounts.
43. **[R] Filtering donations by KHQR crashes the page.** `khqr` becomes `Khqr`, an invalid enum value. [donations/page.tsx](<../src/app/(admin)/admin/donations/page.tsx>)
44. **[R] Card revenue is always zero for webhook payments.** The metric counts `card`; the webhook writes `Stripe`.
45. **[R] "Monthly revenue" ignores the year.**
46. **[R] A paid booking keeps `payment_status = Pending`.** The webhook updates only `status`.
47. **[R] Partial refunds are ignored.** [webhook](../src/app/api/stripe/webhook/route.ts)
48. **[R] One declined card marks the donation `Failed`** while the checkout is still open.
49. **[R] The Stripe idempotency key omits email and project name.** Changing either within 10 minutes makes Stripe reject the request. [stripe.actions.ts](../src/server/actions/stripe.actions.ts)
50. **[R] Local payment promises a confirmation email that is never sent.**
51. **[R] The Facebook, Twitter and copy-link share buttons do nothing.** [success page](../src/app/payment/success/page.tsx)
52. **[R] The roles disagree.** The admin layout admits managers, actions require admin, login sends managers to the portal, and `super_admin` does not exist.
53. **[R] An admin can delete or demote themselves or the last admin**, with no audit entry. [users.service.ts](../src/server/services/users.service.ts)
54. **[R] User lists stop at 1000 (500 for volunteers)**, giving wrong counts and "Unknown User".
55. **[R] A cancelled event cannot be edited** because the form schema lacks `Cancelled`.
56. **[R] The auth callback defaults to `/admin/dashboard`.** Use `/auth/redirect`.
57. **[R] `login` and `register` never validate input on the server.** [auth.actions.ts](../src/server/actions/auth.actions.ts)
58. **[R] There is no password reset.** "Forgot password?" links to `#`.
59. **[R] Intended error messages are now masked**, such as "Too many submissions" or role assignment failures. Add a user-facing error class. [safe-action.ts](../src/shared/lib/safe-action.ts)
60. **[R] Every contact topic receives a volunteer confirmation email.**

## D. Operations and hardening (P1)

61. **[T] Sentry is not set up for this build.** No `instrumentation.ts` or `instrumentation-client.ts` exists, and the client config is absent from `.next/static`.
62. **[U] Email is sent from `yadcambodia.org` while the site is `yadkh.org`.** Verify the sending domain. [send.ts](../src/lib/email/send.ts)
63. **[R] `sendEmail` never throws and callers ignore its result**, so failures go unnoticed and the webhook's `try/catch` does nothing.
64. **[R] The newsletter has no unsubscribe link or double opt-in.**
65. **[T] The CI step `npm audit --audit-level=high` will fail** given items 7 and 8.
66. **[U] The CI build is likely to fail.** It supplies no `STRIPE_SECRET_KEY`, and `lib/stripe` throws on import. [ci.yml](../.github/workflows/ci.yml)
67. **[R] ESLint switches off `rules-of-hooks`, `exhaustive-deps` and `no-unused-vars`**, so "lint clean" hides real problems. [eslint.config.js](../eslint.config.js)
68. **[R] Coverage is thin.** Four end-to-end tests do not run in CI, and nothing tests payment actions or RLS.
69. **[R] Page size and page number are unsafe.** Several schemas have no maximum, and `parseInt` can pass `NaN`.
70. **[R] Search text is pasted into PostgREST `.or()` filters**, so commas or parentheses break or alter the query.
71. **[R] Partner actions skip `createSafeAction`**: no validation, and raw database errors reach the client.
72. **[R] Report actions and the auth callback expose raw error messages**, the callback in the URL.
73. **[T] Every page renders on demand.** `revalidate` has no effect, a cost of the nonce CSP and `getLocale()`.
74. **[R] Admin has no error boundary**, and the reports page shows a failure as an empty list.
75. **[R] Staff get no notification** of new inquiries, applications or local payments.
76. **[R] Public forms have no CAPTCHA or other bot protection.**
77. **[R] Audit coverage is partial.** Users, roles, donors, members, partners and programs are not logged, and there is no log viewer.

## E. SEO, UX and performance (P2)

78. **[R] Pages inherit the canonical URL `/`** from the root layout. [layout.tsx](../src/app/layout.tsx)
79. **[R] `hreflang` points to `/en-US` and `/km-KH`**, which do not exist.
80. **[R] Google verification falls back to `google-site-verification-code-here`.**
81. **[R] The organisation name differs**: "Youth Action for Development" and "Youth Advancement for Development".
82. **[R] The sitemap omits many public routes** (subpages of about and programs, news, report).
83. **[R] The social image fetches its logo from the production site**, so it depends on that site being up.
84. **[T] Six images are 6–7 MB each**, about 39 MB in `public`. Convert and resize.
85. **[R] A missing `placeholder.jpg` is used as the event image fallback.** [event/page.tsx](<../src/app/(main)/event/page.tsx>)
86. **[R] The full variable Material Symbols font is loaded for icons.** Subset it or use SVG icons.
87. **[R] Admin buttons do nothing**: New Inquiry, Add Room, donation header actions, row "More options" and "View Details".
88. **[R] Public controls do nothing**: View Curriculum, annual report and prospectus `#` links, chart year buttons. The user page's header button is also inert, while `CreateUserButton` is unused.
89. **[R] The cookie choice is saved but never read**, so declining changes nothing.

## F. Cleanup and refactoring (P2)

90. **[T] Remove or wire up unused modules**: `lib/env.ts`, `lib/indexnow.ts`, `infra/storage/storage.ts`, and the `donation.types.ts` and `donors/types` files.
91. **[T] Remove unused components and hooks**: `DonateHeader` (also has a wrong-case image path), `ResponsiveGrid`, both `SectionContainer`s, `QuoteBlock`, `Badge`, `EmptyState`, `LoadingState`, `ParallaxLayer`, `PinnedSection`, `use-mobile`, `usePermissions`.
92. **[T] Review unused dependencies**: `class-variance-authority`, `dotenv`, `next-themes`, `react-intersection-observer`, `tw-animate-css`, `cross-env`.
93. **[T] Delete the duplicate `features/Static/programs/components/ProgramsTable.tsx`** and its modal.
94. **[R] Merge `validations/` into `validators/`**, and the two `createDonationDraftSchema` definitions.
95. **[R] Remove the repeated `"use server"` lines** in several action files.
96. **[R] Use one Supabase client factory.** Pages and services build `new SupabaseClient` inline with `process.env.X!`.
97. **[R] Restore types.** `BaseRepository` casts the client to `any` and payloads are `any`; regenerate `supabase.ts`.
98. **[R] Simplify the server layers.** Auth is checked in both actions and services, and session and service-role clients are mixed.
99. **[R] Remove dead code**: unused i18n setup (or finish Khmer), `isProtectedApiRoute`, unused schemas, and revalidation of the missing `/radical-transparency` route.
100. **[R] Clean the repo**: stale `openapi.json` (reveals the project host), prompt files in `docs/`, `.claude/skills`, `skills-lock.json`, and the seeded `password123` admin.

## Suggested fix order

1. **Today:** hide local payment (1, 2), lock down items 3–6, upgrade packages (7, 8).
2. **Database:** one new migration aligning enums, columns and RLS (9–32). Check the live schema first.
3. **Workflows:** bookings and payment approval (33–37), then remove placeholder content (38–42).
4. **Operations:** Sentry, email and CI (59–68).
5. **Polish and cleanup:** the rest.
