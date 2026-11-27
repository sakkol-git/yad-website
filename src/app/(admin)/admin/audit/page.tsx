import type { Metadata } from "next";
import Link from "next/link";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { createAdminClient } from "@/shared/lib/supabase/admin";
import { listAllAuthUsers } from "@/server/services/users.service";
import { parsePage } from "@/lib/query";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";

export const metadata: Metadata = { title: "Audit Log | YAD Admin" };

const PAGE_SIZE = 25;

export default async function AuditLogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  await requireAdminPage();
  const page = parsePage((await searchParams).page);
  const from = (page - 1) * PAGE_SIZE;

  const admin = createAdminClient();
  const [{ data: entries, count, error }, users] = await Promise.all([
    admin
      .from("audit_logs")
      .select("id, user_id, entity, action, changes, created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + PAGE_SIZE - 1),
    listAllAuthUsers(admin),
  ]);
  if (error) throw error;

  const emailById = new Map(users.map((u) => [u.id, u.email]));
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  return (
    <AdminPageLayout>
      <AdminPageHeader title="Audit Log" description="Who changed what, newest first." />
      <div className="overflow-x-auto rounded-md border border-outline-variant/30">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-outline-variant/30">
              {["When", "Who", "Action", "Area", "Details"].map((h) => (
                <th key={h} scope="col" className="p-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(entries ?? []).map((entry) => (
              <tr key={entry.id} className="border-b border-outline-variant/20 align-top">
                <td className="p-3 whitespace-nowrap">
                  {new Date(entry.created_at).toLocaleString("en-GB", {
                    timeZone: "Asia/Phnom_Penh",
                  })}
                </td>
                <td className="p-3">
                  {entry.user_id ? (emailById.get(entry.user_id) ?? entry.user_id) : "System"}
                </td>
                <td className="p-3">{entry.action}</td>
                <td className="p-3">{entry.entity}</td>
                <td className="p-3 font-mono text-xs break-all">{JSON.stringify(entry.changes)}</td>
              </tr>
            ))}
            {!entries?.length && (
              <tr>
                <td colSpan={5} className="p-6 text-center">
                  No entries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <nav aria-label="Audit log pages" className="flex items-center gap-4 text-sm">
        {page > 1 && <Link href={`?page=${page - 1}`}>Previous</Link>}
        <span>
          Page {page} of {totalPages}
        </span>
        {page < totalPages && <Link href={`?page=${page + 1}`}>Next</Link>}
      </nav>
    </AdminPageLayout>
  );
}
