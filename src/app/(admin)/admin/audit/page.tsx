import type { Metadata } from "next";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { listAllAuthUsers } from "@/server/services/users.service";
import { currentHref, parsePage, parsePageSize } from "@/lib/query";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { AuditTable } from "./AuditTable";

export const metadata: Metadata = { title: "Audit log" };

export default async function AuditLogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const params = await searchParams;
  const page = parsePage(params.page);
  const size = params.size ? parsePageSize(params.size) : 25;
  const from = (page - 1) * size;

  const admin = createAdminClient();
  const [{ data: entries, count, error }, users] = await Promise.all([
    admin
      .from("audit_logs")
      .select("id, user_id, entity, action, changes, created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + size - 1),
    listAllAuthUsers(admin).catch(() => []),
  ]);

  const emailById = new Map(users.map((u) => [u.id, u.email]));

  return (
    <AdminPageLayout>
      <AdminPageHeader title="Audit log" description="Who changed what, newest first." />
      {error ? (
        <LoadError what="The audit log" retryHref={currentHref("/admin/audit", params)} />
      ) : (
        <AuditTable
          entries={(entries ?? []).map((entry) => ({
            id: entry.id,
            who: entry.user_id ? (emailById.get(entry.user_id) ?? "Deleted account") : "System",
            action: entry.action,
            entity: entry.entity,
            changes: entry.changes,
            created_at: entry.created_at,
          }))}
          count={count ?? 0}
          page={page}
          pageSize={size}
        />
      )}
    </AdminPageLayout>
  );
}
