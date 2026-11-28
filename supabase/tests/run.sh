#!/usr/bin/env bash
# Applies every migration to an EMPTY database, re-applies the newest ones to prove
# they are re-runnable, then runs the access and write-path checks.
# Usage: DATABASE_URL=postgres://user:pass@host:port/db supabase/tests/run.sh
set -euo pipefail
: "${DATABASE_URL:?Set DATABASE_URL to an empty, disposable database}"
cd "$(dirname "$0")/.."

run() { psql "$DATABASE_URL" -X -q -v ON_ERROR_STOP=1 "$@"; }

run -f tests/supabase_stubs.sql
for file in migrations/*.sql; do
  echo "apply $file"
  run -1 -f "$file"
done
# Re-apply the newest batch (same date prefix) to prove it can be run again. Older
# migrations are not re-run after newer ones: a deployed database never does that.
latest=$(ls migrations/*.sql | sed -E 's#.*/([0-9]{8}).*#\1#' | sort | tail -1)
for file in migrations/"$latest"*.sql; do
  echo "re-apply $file"
  run -1 -f "$file"
done
run -f tests/security_test.sql
