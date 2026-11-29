import { cn } from "@/shared/lib/utils";

/**
 * A dashed, hand-drawn path that links items laid out in a row (programs, steps, years).
 * Place it inside a `relative` container behind the items; it shows on wide screens only.
 */
export function JourneyPath({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-1/2 hidden h-28 w-full -translate-y-1/2 text-primary/30 lg:block",
        className,
      )}
    >
      <path
        d="M40 70 C 240 10, 380 120, 600 60 S 960 0, 1160 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
