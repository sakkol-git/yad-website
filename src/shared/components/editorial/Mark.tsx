import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type MarkVariant = "marker" | "circle" | "scribble";

/**
 * A hand-drawn mark on the words that matter in a statement: a saffron marker, a circle or a
 * scribbled underline. Use at most one per section. The marks are decoration only (hidden from
 * assistive technology) and draw themselves as they scroll into view where the browser supports
 * scroll-driven animation; elsewhere, and with reduced motion, they are simply shown.
 *
 * `accent` sets the words in Playfair Display italic. Never use it on Khmer text.
 */
export function Mark({
  children,
  variant = "marker",
  accent = false,
  className,
}: {
  children: ReactNode;
  variant?: MarkVariant;
  accent?: boolean;
  className?: string;
}) {
  const accentClass = accent && "font-[family-name:var(--font-playfair-display)] italic";

  if (variant === "marker") {
    return <span className={cn("mark-marker", accentClass, className)}>{children}</span>;
  }

  if (variant === "scribble") {
    return (
      <span className={cn("relative inline-block", accentClass, className)}>
        {children}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 20"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.22em] w-full text-secondary"
        >
          <path
            className="mark-draw"
            pathLength={1}
            d="M3 13 C 40 4, 80 18, 120 9 S 180 6, 197 11"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  // Circle: on phones the words may wrap, so a coloured underline stands in for the circle.
  return (
    <span
      className={cn(
        "relative underline decoration-secondary decoration-2 underline-offset-8 sm:inline-block sm:whitespace-nowrap sm:no-underline",
        accentClass,
        className,
      )}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -left-[4%] -top-[14%] hidden h-[128%] w-[108%] text-secondary sm:block"
      >
        <path
          className="mark-draw"
          pathLength={1}
          d="M210 8C120 4 30 18 12 48c-16 28 70 46 190 44 120-2 190-22 186-46C384 18 300 6 180 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
