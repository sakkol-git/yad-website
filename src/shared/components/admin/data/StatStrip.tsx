import Link from "next/link";
import { formatCount } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

export interface Stat {
  label: string;
  /** Numbers are grouped; strings (money) are shown as given. */
  value: number | string;
  /** Opens the list behind the number. */
  href?: string;
  /** Marks a number that waits on staff. */
  needsAction?: boolean;
}

/**
 * A quiet row of figures inside one surface. Use only where the numbers lead to action, and pass
 * values from unfiltered queries so they do not change while someone searches.
 */
export function StatStrip({ stats, label }: { stats: Stat[]; label: string }) {
  return (
    <section
      aria-label={label}
      className="grid grid-cols-2 overflow-hidden rounded-control border border-outline-variant bg-surface-container-lowest sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]"
    >
      {stats.map((stat) => {
        const body = (
          <>
            <span className="text-xs font-medium text-on-surface-variant">{stat.label}</span>
            <span
              className={cn(
                "text-xl font-bold tabular-nums",
                stat.needsAction && Number(stat.value) > 0
                  ? "text-on-warning-container"
                  : "text-on-surface",
              )}
            >
              {typeof stat.value === "number" ? formatCount(stat.value) : stat.value}
            </span>
          </>
        );
        const cell =
          "flex flex-col gap-1 border-b border-r border-outline-variant/50 px-4 py-3 [margin:0_-1px_-1px_0]";
        return stat.href ? (
          <Link
            key={stat.label}
            href={stat.href}
            className={cn(
              cell,
              "hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
            )}
          >
            {body}
          </Link>
        ) : (
          <div key={stat.label} className={cell}>
            {body}
          </div>
        );
      })}
    </section>
  );
}
