import { currentHref, matchOption, parsePage, parsePageSize } from "@/lib/query";
import { getEvents, getEventStats } from "@/server/actions/event.actions";
import { EventsTable } from "@/features/Entities/events/components/EventsTable";
import { AdminPageLayout } from "@/shared/components/admin/layout/AdminPageLayout";
import { AdminPageHeader } from "@/shared/components/admin/layout/AdminPageHeader";
import { AddRecordButton } from "@/shared/components/admin/ui/AddRecordButton";
import { StatStrip } from "@/shared/components/admin/data/StatStrip";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";

export const metadata = { title: "Events" };

const STATUSES = ["Upcoming", "Ongoing", "Completed", "Cancelled"] as const;

export default async function EventsPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const page = parsePage(searchParams.page);
  const size = parsePageSize(searchParams.size);
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const status = matchOption(searchParams.status, STATUSES);

  const [result, stats] = await Promise.all([
    getEvents({ page, limit: size, search, status }),
    getEventStats({}),
  ]);

  return (
    <AdminPageLayout>
      <AdminPageHeader
        title="Events"
        description="Events shown on the website, from planning to completion."
        actions={<AddRecordButton label="Add event" />}
      />
      {stats.success && stats.data && (
        <StatStrip
          label="Event figures"
          stats={[
            { label: "All events", value: stats.data.totalCount },
            { label: "Dated from today", value: stats.data.upcomingCount },
          ]}
        />
      )}
      {result.success && result.data ? (
        <EventsTable
          events={result.data.data}
          count={result.data.count}
          page={page}
          pageSize={size}
          isFiltered={!!(search || status)}
        />
      ) : (
        <LoadError what="Events" retryHref={currentHref("/admin/events", searchParams)} />
      )}
    </AdminPageLayout>
  );
}
