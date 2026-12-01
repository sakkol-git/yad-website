"use client";

import { useState } from "react";
import { CENTER_ACTIVITIES, type ActivityGroup } from "@/shared/constants/centers";
import { cn } from "@/shared/lib/utils";

const GROUPS: { id: ActivityGroup; label: string; icon: string; tone: string }[] = [
  {
    id: "learn",
    label: "Learn",
    icon: "school",
    tone: "bg-tertiary-container text-on-tertiary-container",
  },
  {
    id: "play",
    label: "Play",
    icon: "sports_soccer",
    tone: "bg-secondary-container text-on-secondary-container",
  },
  { id: "care", label: "Care", icon: "favorite", tone: "bg-primary text-on-primary" },
];

const TILTS = ["md:-rotate-3", "md:rotate-2", "md:-rotate-1", "md:rotate-3"];

/**
 * The center activities as stickers, with buttons that pick out what children learn, play or
 * are cared for. Every activity stays on screen; the others fade, so nothing jumps around.
 */
export function ActivityFinder() {
  const [group, setGroup] = useState<ActivityGroup | null>(null);
  const shown = CENTER_ACTIVITIES.filter((activity) => !group || activity.group === group);

  return (
    <div className="mt-12">
      <div role="group" aria-label="Show activities" className="flex flex-wrap gap-2">
        <FilterButton active={!group} onClick={() => setGroup(null)} icon="apps">
          Everything
        </FilterButton>
        {GROUPS.map((g) => (
          <FilterButton
            key={g.id}
            active={group === g.id}
            onClick={() => setGroup(g.id)}
            icon={g.icon}
          >
            {g.label}
          </FilterButton>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-sm font-medium text-on-surface-variant">
        {group
          ? `${shown.length} ${GROUPS.find((g) => g.id === group)!.label.toLowerCase()} activities highlighted`
          : `All ${CENTER_ACTIVITIES.length} activities`}
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {CENTER_ACTIVITIES.map((activity, i) => {
          const tone = GROUPS.find((g) => g.id === activity.group)!.tone;
          const dim = group !== null && activity.group !== group;
          return (
            <li
              key={activity.text}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center gap-3 rounded-[2rem] p-4 text-center shadow-[0_18px_36px_-24px_rgb(17_20_19/0.6)] transition-[opacity,scale,rotate] duration-300 motion-reduce:transition-none sm:p-6",
                tone,
                TILTS[i % TILTS.length],
                dim ? "scale-90 opacity-40" : "motion-safe:md:hover:rotate-0",
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-[1.6rem] border-2 border-dashed border-current opacity-25"
              />
              <span
                aria-hidden="true"
                className="flex size-16 items-center justify-center rounded-full bg-white/60 sm:size-20"
              >
                <span className="material-symbols-outlined text-[40px]! text-on-surface sm:text-[48px]!">
                  {activity.icon}
                </span>
              </span>
              <span className="text-balance text-sm font-semibold leading-snug sm:text-base">
                {activity.text}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        active
          ? "border-primary bg-primary text-on-primary"
          : "border-primary/25 bg-surface text-primary hover:border-primary",
      )}
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
        {icon}
      </span>
      {children}
    </button>
  );
}
