import {
  currentHref,
  matchOption,
  parsePage,
  parsePageSize,
  parseSort,
  sanitizeSearch,
} from "@/lib/query";
import { requireAdminPage } from "@/server/permissions/page-guards";
import { createClient } from "@/shared/lib/supabase/server";
import { ApplicationsTable } from "./ApplicationsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { Metadata } from "next";
import type { Database } from "@/shared/types/supabase";

type Application = Database["public"]["Tables"]["student_applications"]["Row"];

export const metadata: Metadata = { title: "Applications" };

const STATUSES = ["pending", "reviewed", "accepted", "rejected"] as const;

export default async function AdminApplicationsPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage();
  const supabase = await createClient();
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const status = matchOption(searchParams.status, STATUSES);
  const sort = parseSort(searchParams, ["created_at"] as const, {
    column: "created_at",
    ascending: false,
  });
  const from = (page - 1) * size;

  let query = supabase.from("student_applications").select("*", { count: "exact" });
  const term = sanitizeSearch(search);
  if (term) {
    query = query.or(`first_name.ilike.%${term}%,last_name.ilike.%${term}%,email.ilike.%${term}%`);
  }
  if (status) query = query.eq("status", status);

  const {
    data: applications,
    count,
    error,
  } = await query.order(sort.column, { ascending: sort.ascending }).range(from, from + size - 1);

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Applications"
        description="Dormitory and scholarship applications from students. Read each essay, then decide."
      />
      {error ? (
        <LoadError
          what="Applications"
          retryHref={currentHref("/admin/applications", searchParams)}
        />
      ) : (
        <ApplicationsTable
          applications={(applications ?? []) as Application[]}
          count={count ?? 0}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status)}
        />
      )}
    </AdminPageLayout>
  );
}
