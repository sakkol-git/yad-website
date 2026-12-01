# CI and content publishing

Main pushes use a short CI run because applicable tests are run locally before pushing.

| Trigger | Checks |
| --- | --- |
| Push to `main` | Install dependencies, generate route types, typecheck, lint |
| Pull request targeting `main` | The above plus unit tests, dependency audit, production build, Chromium browser tests and PostgreSQL migration/security checks |
| Manual `CI` workflow run | The same full checks as a pull request |

Newer runs cancel superseded CI runs for the same event and branch. Manual runs have a separate
concurrency group so a content push does not cancel a requested full check. Job IDs remain `build`
and `database`; `database` is skipped on a main push. No branch protections are changed.

To run the full workflow, open GitHub Actions → CI → Run workflow and choose the branch, or run:

```sh
gh workflow run ci.yml --ref main
```

Run the applicable local checks in AGENTS.md before committing and pushing. A green push CI run
confirms typecheck and lint only; it does not mean the full test suite ran remotely.

The workflow has no deployment job. Vercel configuration is unchanged, and its Git integration
still needs its own build before publishing. Reducing CI does not guarantee shorter production
latency if Vercel already builds independently; hosted deployment checks and project settings
were not changed. See [Vercel Git deployments](https://vercel.com/docs/git/vercel-for-github).

After pushing, confirm the remote commit and finish without waiting for CI or deployment unless
explicitly asked to verify them.
