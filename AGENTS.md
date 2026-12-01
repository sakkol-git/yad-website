# YAD Cambodia engineering guide

This repository serves the YAD Cambodia public website and staff administration. The member portal
is retired; its records remain available to staff. Visitors can apply, volunteer, inquire about homestays and donate. Changes to those journeys can affect private records, payment state and public claims.

## Official NGO source documents

The project owner designates the following brochures as YAD Cambodia's official, final legal and organizational source documents for program information and the NGO's core purpose.

- [Brochure WHAT-WE-DO YAD-FinalA.pdf](<docs/documents/Brochure WHAT-WE-DO YAD-FinalA.pdf>)
- [Brochure WHAT-WE-DO YAD-FinalB.pdf](<docs/documents/Brochure WHAT-WE-DO YAD-FinalB.pdf>)

Start with [the full readable core reference](docs/documents/CORE.md), which transcribes both brochures with source locations and extraction notes. Consult the original PDF whenever wording or visual details need verification.

Read both documents before creating or changing content about YAD's mission, purpose, programs, beneficiaries, activities or organizational identity. Together they are the controlling source for those facts. Their stated information takes precedence over conflicting website copy, older project documents, implementation assumptions and generated drafts.

Preserve the meaning, names, scope and commitments stated in these documents when writing, translating or designing content. Claims must be supported by the documents or by an explicit subsequent correction from the project owner. If the documents conflict with each other or omit a required fact, ask the project owner to resolve that specific point before publishing it.

Keep the original PDFs intact in `docs/documents/`. Replacement or revision requires an explicit instruction from the project owner. Record any approved replacement and update these references so future work uses the current authoritative material.

## Work in the right checkout

Start with `git status -sb`, `git worktree list` and the diff for the affected paths. Check which checkout serves the local preview. Preserve existing staged, unstaged and untracked work. Follow the request through its route, form, action, permission check, persistence and visible result before editing. Use the smallest complete change and stage only its files or hunks.

### Do not create worktrees for this project

Work in the existing workspace checkout. Do not create a Git worktree for local changes, implementation, verification, integration or release. A dirty working tree is not a reason to create another worktree or clone. This rule also applies to delegated agents and overrides generic recommendations to isolate changes in a new checkout.

Preserve unrelated staged, unstaged and untracked work. Inspect the relevant diffs, edit only the requested scope, and stage only intended files or hunks. Do not reset, stash, discard or relocate another person's changes to make the checkout clean. Existing worktrees must not be deleted or reorganized without an explicit request.

Integrate remote changes in the current checkout when it can be done safely. If overlapping local work prevents integration, report the exact conflicting paths and continue independent work. Create a new worktree only if the user explicitly requests one in the current task.

## Run and navigate the project

Use Node 22 and npm to match CI. Run `npm ci` in a fresh checkout, then `npm run dev` for the local site. Consult `.env.example` for setting names. Keep credentials in the environment provided by the operator. Never read or edit secret-bearing environment files or print credentials.

| Location | Responsibility |
| --- | --- |
| `src/app` | Next.js App Router pages, layouts, error boundaries and API handlers. The route groups `(main)` and `(admin)` provide public and staff experiences; retired `(portal)` routes redirect home. |
| `src/features` and `src/shared` | Domain UI, shared controls, typography, animation, types and Supabase client factories. Reuse the existing components and design tokens. |
| `src/server` | Actions, validators, permissions, services, repositories, public data reads and cache tags. Follow comparable callers and use explicit imports. |
| `src/lib` | Payment, mail, logging, URL and rate-limit integrations. Keep provider details at these boundaries. |
| `supabase/migrations` and `supabase/tests` | Ordered database changes and checks against an empty test database. |
| `src/i18n` and `messages` | Locale configuration and English/Khmer dictionaries. Check the affected route’s actual locale support. |

## Staff-only access

The owner retired public account access and the member portal. Staff and administrators sign in at
`/login` only; never add login, registration or account/portal controls to the
public navbar. Preserve role checks and staff password recovery. Retired `/portal` routes return
home and public registration stays disabled. See [STAFF_ACCESS.md](docs/STAFF_ACCESS.md).

## Preserve application contracts

- Enforce identity, role and record ownership on the server. Use the session client for user-scoped access. The service-role client bypasses row-level security and belongs only in trusted server code with an explicit authorization path. Check the operation against `src/server/permissions` even when navigation hides its control.
- Publish member, donor and partner data through the approved public views. Keep private fields out of HTML, client payloads, logs and telemetry. Invalidate the relevant public cache tag after a staff mutation. Record sensitive staff mutations with the existing audit service.
- Validate form data at the server boundary. Distinguish a successful empty result from a failed read. Keep safe recovery actions available after a failure. Use aggregate fallback figures only when their source is known and their labels describe what was counted.
- Derive checkout amounts from stored records. Verify webhook signatures, preserve valid status transitions and account for duplicate, delayed and failed events. A return to the success page alone cannot settle a payment. Local bank/KHQR references require staff verification. Exercise payment changes with sandbox records.
- Check deployed migration history before changing existing SQL. Prefer a forward migration for shared schemas. Update database types, validation, readers and writers together. An application deployment and a database migration are separate operations.
- Keep public content, photographs, translations and financial claims grounded in approved material. Mark outstanding approvals and human testing as pending in the relevant project tracker. For interface changes, preserve keyboard access, visible focus, clear labels and reduced-motion behavior. Check the actual route at narrow and desktop widths.

## Verify the change

Use the commands in the target branch’s `package.json` and `.github/workflows/ci.yml`. Choose local checks for the behavior changed and complete the applicable local release checks for a major change.

| Change | Verification |
| --- | --- |
| TypeScript or routing | Run `npx next typegen` then `npm run typecheck`. Run `npm run lint` and `npm test`. |
| Public or authenticated UI | Run `npm run build`, install Chromium with `npx playwright install chromium`, then run `npm run test:e2e`. Ensure port 3000 is free or serves this exact candidate. Exercise the changed control as its intended user. |
| Schema, policy or write path | Run `supabase/tests/run.sh` with `DATABASE_URL` pointing to an empty, disposable PostgreSQL 17 database. Verify allowed and denied operations, persisted rows and upgrade compatibility where relevant. |
| Dependency or integration | Review the lockfile, run `npm audit --omit=dev --audit-level=high`, and check the affected provider contract using its test environment. |
| Documentation | Check paths, commands and claims against the target revision. Preserve framework-managed instructions below. |

Push CI runs typecheck and lint only; full build, tests, dependency audit and database checks run on pull requests or manual dispatch. Complete applicable local checks before pushing; reduced CI does not replace them. See [CI.md](docs/CI.md). CI uses placeholder provider settings for the build and public browser tests. Report sandbox payment settlement, authenticated walkthroughs and deployed database behavior as verified only when those checks actually ran.

## Ship every change

**Absolute rule from the project owner: commit and push every change.** After any adjustment to this project, however small, complete the relevant local checks, commit it, push it to `origin/main` and confirm the remote SHA. Do not wait to be asked. This covers code, content, design, configuration and documentation. A task the owner explicitly limits to discussion, planning, review or local work follows that narrower scope. Never push a change whose relevant checks fail; fix it or report the blocker. Waiting for remote CI or deployment completion is not part of this workflow.

1. Commit the intended changes and fetch the latest `origin/main`. Integrate against that revision in the existing workspace checkout, following the no-new-worktree rule above. Preserve unrelated edits. Resolve conflicts and rerun affected checks on the integrated candidate.
2. Merge through the repository’s permitted workflow. A fast-forward is sufficient when the candidate already contains the latest main. Honor required PR reviews and branch protections. Push the integrated commit to `origin/main` and confirm the remote SHA. Never force-push shared history.
3. After a successful push, finish without watching, polling or waiting for GitHub Actions or Vercel. Do not run CI watchers, deployment wait loops or production browser checks unless the user explicitly requests them. Keep CI and deployment automation enabled. If branch protections require checks or reviews before integration, honor them and report the blocker rather than bypassing them.
4. Report the pushed commit, target branch and relevant local verification. State that CI and deployment were not monitored; do not claim the commit is deployed or remote checks passed without evidence. If the user explicitly requests deployment verification, follow that narrower instruction and use read-only or sandbox checks for sensitive workflows.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
