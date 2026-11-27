import Link from "next/link";
import { getMembers } from "@/server/actions/member.actions";
import { MembersTable } from "@/features/Entities/members/components/MembersTable";
import { Button } from "@/shared/components/ui/Button";

export const metadata = {
  title: "Members Management - YAD Admin",
};

export default async function MembersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[]; search?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedPage = typeof params.page === "string" ? Number(params.page) : 1;
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 && requestedPage <= 100_000
      ? requestedPage
      : 1;
  const search = typeof params.search === "string" ? params.search.trim().slice(0, 200) : "";
  const result = await getMembers({ page, limit: 10, search: search || undefined });

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-gutter">
      <form
        action="/admin/members"
        role="search"
        aria-label="Find members"
        className="flex flex-wrap items-end gap-3"
      >
        <label className="min-w-0 grow text-sm font-medium">
          Search members
          <input
            type="search"
            name="search"
            key={search}
            defaultValue={search}
            maxLength={200}
            className="mt-1 block min-h-11 w-full rounded-control border border-outline bg-surface px-3"
          />
        </label>
        <Button type="submit">Search</Button>
        {search && (
          <Button asChild variant="outline">
            <Link href="/admin/members">Clear search</Link>
          </Button>
        )}
      </form>
      {search && <p className="text-sm wrap-anywhere">Search results for “{search}”</p>}
      {result.success && result.data ? (
        <MembersTable
          members={result.data.data}
          count={result.data.count}
          page={page}
          filtered={!!search}
        />
      ) : (
        <p role="status">
          Members could not be loaded.{" "}
          <Link
            className="underline"
            href={
              search
                ? `/admin/members?${new URLSearchParams({ search, page: String(page) })}`
                : "/admin/members"
            }
          >
            Try again
          </Link>
        </p>
      )}
    </div>
  );
}
