# YAD Cambodia engineering guide

This repository serves the YAD Cambodia public website, member portal and staff administration. Visitors can apply, volunteer, inquire about homestays and donate. Changes to those journeys can affect private records, payment state and public claims.

## Work in the right checkout

Start with `git status -sb`, `git worktree list` and the diff for the affected paths. Check which checkout serves the local preview. Preserve existing staged, unstaged and untracked work. Follow the request through its route, form, action, permission check, persistence and visible result before editing. Use the smallest complete change and stage only its files or hunks.

## Run and navigate the project

Use Node 22 and npm to match CI. Run `npm ci` in a fresh checkout, then `npm run dev` for the local site. Consult `.env.example` for setting names. Keep credentials in the environment provided by the operator. Never read or edit secret-bearing environment files or print credentials.

| Location | Responsibility |
| --- | --- |
| `src/app` | Next.js App Router pages, layouts, error boundaries and API handlers. The route groups `(main)`, `(portal)` and `(admin)` distinguish public, member and staff experiences. |
| `src/features` and `src/shared` | Domain UI, shared controls, typography, animation, types and Supabase client factories. Reuse the existing components and design tokens. |
| `src/server` | Actions, validators, permissions, services, repositories, public data reads and cache tags. Follow comparable callers and use explicit imports. |
| `src/lib` | Payment, mail, logging, URL and rate-limit integrations. Keep provider details at these boundaries. |
| `supabase/migrations` and `supabase/tests` | Ordered database changes and checks against an empty test database. |
| `src/i18n` and `messages` | Locale configuration and English/Khmer dictionaries. Check the affected route’s actual locale support. |

## Preserve application contracts

- Enforce identity, role and record ownership on the server. Use the session client for user-scoped access. The service-role client bypasses row-level security and belongs only in trusted server code with an explicit authorization path. Check the operation against `src/server/permissions` even when navigation hides its control.
- Publish member, donor and partner data through the approved public views. Keep private fields out of HTML, client payloads, logs and telemetry. Invalidate the relevant public cache tag after a staff mutation. Record sensitive staff mutations with the existing audit service.
- Validate form data at the server boundary. Distinguish a successful empty result from a failed read. Keep safe recovery actions available after a failure. Use aggregate fallback figures only when their source is known and their labels describe what was counted.
- Derive checkout amounts from stored records. Verify webhook signatures, preserve valid status transitions and account for duplicate, delayed and failed events. A return to the success page alone cannot settle a payment. Local bank/KHQR references require staff verification. Exercise payment changes with sandbox records.
- Check deployed migration history before changing existing SQL. Prefer a forward migration for shared schemas. Update database types, validation, readers and writers together. An application deployment and a database migration are separate operations.
- Keep public content, photographs, translations and financial claims grounded in approved material. Mark outstanding approvals and human testing as pending in the relevant project tracker. For interface changes, preserve keyboard access, visible focus, clear labels and reduced-motion behavior. Check the actual route at narrow and desktop widths.

## Verify the change

Use the commands in the target branch’s `package.json` and `.github/workflows/ci.yml`. Choose local checks for the behavior changed and run the release workflow for a major change.

| Change | Verification |
| --- | --- |
| TypeScript or routing | Run `npx next typegen` then `npm run typecheck`. Run `npm run lint` and `npm test`. |
| Public or authenticated UI | Run `npm run build`, install Chromium with `npx playwright install chromium`, then run `npm run test:e2e`. Ensure port 3000 is free or serves this exact candidate. Exercise the changed control as its intended user. |
| Schema, policy or write path | Run `supabase/tests/run.sh` with `DATABASE_URL` pointing to an empty, disposable PostgreSQL 17 database. Verify allowed and denied operations, persisted rows and upgrade compatibility where relevant. |
| Dependency or integration | Review the lockfile, run `npm audit --omit=dev --audit-level=high`, and check the affected provider contract using its test environment. |
| Documentation | Check paths, commands and claims against the target revision. Preserve framework-managed instructions below. |

CI uses placeholder provider settings for the build and public browser tests. Report sandbox payment settlement, authenticated walkthroughs and deployed database behavior as verified only when those checks actually ran.

## Ship every major change

Every major change must be merged into `main`, pushed to `origin/main`, and verified on the resulting production deployment. This includes a user-visible feature or redesign, a material workflow fix, and changes to access control, payments, schema contracts or release behavior. A task explicitly limited to local work, planning or review follows that narrower scope.

1. Commit the intended changes and fetch the latest `origin/main`. Integrate against that revision in a clean checkout. If another worktree holds unrelated edits, preserve it. Resolve conflicts and rerun affected checks on the integrated candidate.
2. Merge through the repository’s permitted workflow. A fast-forward is sufficient when the candidate already contains the latest main. Honor required PR reviews and branch protections. Push the integrated commit to `origin/main` and confirm the remote SHA. Never force-push shared history.
3. Follow GitHub Actions and the Vercel **Production** deployment for that SHA through completion. A feature-branch preview does not complete the release. Diagnose failures, fix them in a focused commit and repeat the affected checks.
4. Open the public production URL and exercise the changed route or control. Use read-only or sandbox checks for sensitive workflows. Report the deployed SHA, CI result, live URL and any remaining verification limits. If a required review or external dependency prevents release, report the exact blocker.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
