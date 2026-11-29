import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

export type PaperTone = "forest" | "butter" | "sky" | "paper";
export type PaperTilt = "left" | "right" | "slight" | "none";

/** Background and text colours for each paper tone. Text contrast is at least 4.5:1 on each. */
export const PAPER_TONES: Record<PaperTone, { card: string; muted: string; chip: string }> = {
  forest: {
    card: "bg-primary text-on-primary",
    muted: "text-on-primary/85",
    chip: "bg-white/15 text-on-primary",
  },
  butter: {
    card: "bg-secondary-container text-on-secondary-container",
    muted: "text-on-secondary-container/90",
    chip: "bg-white/70 text-on-secondary-container",
  },
  sky: {
    card: "bg-tertiary-container text-on-tertiary-container",
    muted: "text-on-tertiary-container/90",
    chip: "bg-white/70 text-on-tertiary-container",
  },
  paper: {
    card: "bg-surface text-on-surface",
    muted: "text-on-surface-variant",
    chip: "bg-surface-container text-on-surface",
  },
};

// Tilts apply from tablet width up; on phones cards sit straight so nothing clips.
const TILTS: Record<PaperTilt, string> = {
  left: "md:-rotate-2",
  right: "md:rotate-[1.5deg]",
  slight: "md:-rotate-1",
  none: "",
};

/**
 * A solid-colour paper card, optionally taped and tilted, with a large faded number.
 * With `href` the whole card is one link and straightens and lifts on hover.
 * Do not tilt cards that hold form fields.
 */
export function PaperCard({
  tone = "paper",
  tilt = "none",
  tape = false,
  number,
  href,
  as: Tag = "article",
  className,
  children,
}: {
  tone?: PaperTone;
  tilt?: PaperTilt;
  tape?: boolean;
  number?: string;
  href?: string;
  as?: "article" | "div" | "li";
  className?: string;
  children: ReactNode;
}) {
  const colours = PAPER_TONES[tone];
  const body = (
    <>
      {number && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -right-2 select-none text-[7rem] font-extrabold leading-none opacity-10"
        >
          {number}
        </span>
      )}
      {children}
    </>
  );
  const surface = cn(
    "relative flex h-full flex-col overflow-hidden rounded-md p-7 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] md:p-8",
    tone === "paper" && "border border-outline-variant/40",
    colours.card,
  );

  return (
    <Tag
      className={cn(
        "group relative",
        TILTS[tilt],
        // A linked card straightens when pointed at.
        href && "transition-[rotate] duration-300 motion-safe:md:hover:rotate-0",
        className,
      )}
    >
      {tape && (
        <span
          aria-hidden="true"
          className="krama absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rotate-2 opacity-90"
        />
      )}
      {href ? (
        <Link
          href={href}
          className={cn(
            surface,
            "transition-[translate,rotate,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background group-hover:shadow-[0_28px_50px_-22px_rgb(17_20_19/0.5)] motion-safe:group-hover:-translate-y-2",
          )}
        >
          {body}
        </Link>
      ) : (
        <div className={surface}>{body}</div>
      )}
    </Tag>
  );
}

/** Small rounded label inside a paper card (audience, year, category). */
export function PaperChip({ tone = "paper", children }: { tone?: PaperTone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest",
        PAPER_TONES[tone].chip,
      )}
    >
      {children}
    </span>
  );
}
