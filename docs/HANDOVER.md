# YAD Cambodia Developer Handover Guide

This document provides critical operational context for maintaining and scaling the YAD Cambodia platform.

## 1. Database Management & RLS

The Supabase PostgreSQL database is secured using explicit Row Level Security (RLS) policies.

- **Public Traffic**: Anonymous visitors can only read public content. Every form is written by a server action; there are no anonymous insert policies.
- **Admin Traffic**: Next.js Server Actions utilize the Service Role Key via `createAdminClient()` to bypass RLS entirely for administrative CRUD operations. **Never expose the Service Role Key to the client.**
- **Roles**: `admin` has full access. `manager` edits members, programs, events and partners, and reads the dashboard, donations and bookings. See `src/server/permissions/roles.ts`.
- **Migrations**: The schema, RLS policies and indexes live only in `supabase/migrations/`. Apply them in order (`supabase db push`).
- **Database checks**: `DATABASE_URL=<empty database> supabase/tests/run.sh` applies all migrations and tests access rules. CI runs it.
- **Public views**: The public site reads `public_members`, `public_partners` and `public_donors`. The base tables are staff-only; add a column to a view only if it is safe to publish.

## 2. Payments

- **Stripe webhook**: point `/api/stripe/webhook` at the production domain and subscribe to `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `charge.refunded` and `charge.dispute.created`.
- **Testing**: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
- **Bank/KHQR**: offered only when the `LOCAL_PAYMENT_*` variables are set. Staff verify donation transfers under Admin > Donations. Older bookings with outstanding transfers remain under Admin > Bookings.
- **Homestay flow**: Guests submit dates and contact details on Our Services. Under Admin > Bookings, an administrator checks availability, assigns a room and confirms the stay. The confirmation email includes the dates. New requests do not go through checkout.

## 3. Playwright E2E Testing

Automated UI tests run within GitHub Actions.

- If you add new critical user flows (e.g., a new application type), write a corresponding `.spec.ts` file in the `tests/` directory.

## 4. Internationalisation (i18n)

The foundation for `next-intl` is configured via `src/i18n/`.

- Dictionaries are located in `messages/en.json` and `messages/km.json`.
- When ready, wrap the `app/(main)` folder within `app/[locale]/(main)` to fully activate localized URL structures.

## 5. Audit Logging

Staff changes are recorded in `audit_logs` and shown under Admin > Audit Log.

- In a server action that changes data, call `recordAudit(user.id, "ACTION", "table_name", id)` from `src/server/services/audit.service.ts`.

## 6. Monitoring and Email

- Sentry starts from `src/instrumentation.ts` and `src/instrumentation-client.ts` when `NEXT_PUBLIC_SENTRY_DSN` is set. Session replay runs only after cookie consent.
- Set `RESEND_API_KEY`, `EMAIL_FROM` (a verified domain) and `STAFF_NOTIFICATION_EMAIL`.
- Staff Google sign-in needs `<site>/auth/callback` in the Supabase Auth redirect allow list. See [STAFF_ACCESS.md](STAFF_ACCESS.md).
- Set `UPSTASH_REDIS_REST_URL` and token so rate limits are shared between instances.

## 7. Cached public data

Public reads go through `src/server/public-data.ts`. Admin actions expire the matching tag; edits made directly in the database appear within an hour.

## 8. Media library

Website images are managed at `/admin/media`. Types, permissions, limits, replacement and clean-up
rules, and the Supabase setup steps are in [MEDIA_LIBRARY.md](MEDIA_LIBRARY.md).
