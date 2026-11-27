import Link from "next/link";
import type { AttentionCounts } from "@/shared/components/admin/nav";
import type { DashboardActivity } from "@/server/actions/dashboard.actions";
import { StatStrip } from "@/shared/components/admin/data/StatStrip";
import { LoadError } from "@/shared/components/admin/feedback/LoadError";
import { PAYMENT_METHOD_GROUPS, methodGroup } from "@/shared/constants/payment-methods";
import { formatCount, formatMoney, formatRelative } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

export interface DashboardData {
  role: string;
  metrics: { activeMembers: number; activePrograms: number; receivedThisMonth: number };
  /** null when the counts could not be loaded. */
  attention: AttentionCounts | null;
  activity: DashboardActivity[];
}

const QUEUES: { key: keyof AttentionCounts; label: string; href: string }[] = [
  {
    key: "applications",
    label: "Applications to review",
    href: "/admin/applications?status=pending",
  },
  {
    key: "volunteers",
    label: "Volunteer requests to answer",
    href: "/admin/volunteers?status=Pending",
  },
  { key: "inquiries", label: "Inquiries to reply to", href: "/admin/inquiries?status=Pending" },
  { key: "bookingRequests", label: "New booking requests", href: "/admin/bookings?status=Inquiry" },
  {
    key: "bookingsInReview",
    label: "Bookings in review",
    href: "/admin/bookings?status=Availability+Review",
  },
  {
    key: "bookingPayments",
    label: "Booking payments to confirm",
    href: "/admin/bookings?status=Pending+Confirmation",
  },
  {
    key: "transfers",
    label: "Donation transfers to verify",
    href: "/admin/donations?status=Processing",
  },
];

const ROLE_NAMES: Record<string, string> = {
  admin: "an administrator",
  manager: "a manager",
  user: "a user",
};

/** The work queue comes first: it is what staff open the portal to clear. */
function WaitingOnYou({ counts }: { counts: AttentionCounts }) {
  const waiting = QUEUES.filter((queue) => counts[queue.key] > 0);
  return (
    <section
      aria-labelledby="waiting-heading"
      className="overflow-hidden rounded-control border border-outline-variant bg-surface-container-lowest"
    >
      <div aria-hidden="true" className="krama h-1.5 [--krama-ink:rgb(224_140_0/0.55)]" />
      <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant/60 px-5 py-4">
        <h2 id="waiting-heading" className="text-base font-bold text-on-surface">
          Waiting on you
        </h2>
        {waiting.length > 0 && (
          <p className="text-sm text-on-surface-variant tabular-nums">
            {formatCount(waiting.reduce((sum, queue) => sum + counts[queue.key], 0))} in all
          </p>
        )}
      </div>
      {waiting.length === 0 ? (
        <p className="px-5 py-8 text-sm text-on-surface-variant">
          Nothing is waiting. New applications, requests and transfers will appear here.
        </p>
      ) : (
        <ul>
          {waiting.map((queue) => (
            <li key={queue.key} className="border-b border-outline-variant/40 last:border-b-0">
              <Link
                href={queue.href}
                className="group flex min-h-14 items-center gap-4 px-5 py-3 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <span className="w-12 text-right text-xl font-bold tabular-nums text-on-warning-container">
                  {formatCount(counts[queue.key])}
                </span>
                <span className="flex-1 text-sm font-medium text-on-surface">{queue.label}</span>
                <span className="text-sm font-semibold text-primary group-hover:underline">
                  Open
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ActivityItem({ item }: { item: DashboardActivity }) {
  const text =
    item.kind === "user" ? (
      <>
        <span className="font-semibold">{item.email}</span> joined as{" "}
        {ROLE_NAMES[item.role ?? "user"] ?? item.role}
      </>
    ) : (
      <>
        <span className="font-semibold">{formatMoney(item.amount, item.currency)}</span> from{" "}
        {item.donorName || "an anonymous donor"} by{" "}
        {PAYMENT_METHOD_GROUPS[methodGroup(item.method)].label.toLowerCase()}
      </>
    );
  return (
    <li className="flex items-start justify-between gap-4 border-b border-outline-variant/40 px-5 py-3 last:border-b-0">
      <p className="text-sm text-on-surface">{text}</p>
      <time dateTime={item.at} className="shrink-0 text-xs text-on-surface-variant">
        {formatRelative(item.at)}
      </time>
    </li>
  );
}

export function AdminDashboard({ data }: { data: DashboardData }) {
  const isAdmin = data.role === "admin";
  return (
    <div className={cn("grid gap-6", isAdmin && "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]")}>
      <div className="space-y-6">
        {isAdmin &&
          (data.attention ? (
            <WaitingOnYou counts={data.attention} />
          ) : (
            <LoadError what="Waiting work" retryHref="/admin/dashboard" />
          ))}
        <StatStrip
          label="Figures"
          stats={[
            {
              label: "Active members",
              value: data.metrics.activeMembers,
              href: "/admin/members?status=Active",
            },
            {
              label: "Active programs",
              value: data.metrics.activePrograms,
              href: "/admin/programs?status=Active",
            },
            {
              label: "Received this month",
              value: formatMoney(data.metrics.receivedThisMonth),
              href: "/admin/donations",
            },
          ]}
        />
      </div>
      <section
        aria-labelledby="activity-heading"
        className="self-start overflow-hidden rounded-control border border-outline-variant bg-surface-container-lowest"
      >
        <h2
          id="activity-heading"
          className="border-b border-outline-variant/60 px-5 py-4 text-base font-bold text-on-surface"
        >
          Recent activity
        </h2>
        {data.activity.length === 0 ? (
          <p className="px-5 py-8 text-sm text-on-surface-variant">
            No donations or new accounts yet.
          </p>
        ) : (
          <ul>
            {data.activity.map((item) => (
              <ActivityItem key={`${item.kind}-${item.id}`} item={item} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
