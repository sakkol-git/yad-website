"use client";

import Link from "next/link";
import { useInViewAnimation } from "@/shared/hooks/useInViewAnimation";
import { TextReveal } from "@/shared/components/animations/TextReveal";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { CHART_HEX } from "@/shared/constants/infographic-tokens";
import { cn } from "@/shared/lib/utils";

/** Each stage is a step in a tree's growth, echoing the tree in the YAD logo. */
const STAGES = [
  {
    id: "donors",
    stage: "Inputs",
    verb: "Plant",
    title: "Donors & Partners",
    items: ["Scholarship Funding", "Operational Grants", "In-kind Support"],
    art: SeedArt,
    accent: CHART_HEX.primary,
    ink: CHART_HEX.primary,
    tint: "#e6eeea",
    // Desktop: each step starts higher than the one before.
    rise: "lg:pt-36",
  },
  {
    id: "programs",
    stage: "Activities",
    verb: "Nurture",
    title: "YAD Programs",
    items: ["DYTP Dormitory", "Porridge & Nutrition Support Program", "Community Schools"],
    art: SproutArt,
    accent: CHART_HEX.secondary,
    ink: "#8a5600",
    tint: CHART_HEX.secondaryContainer,
    rise: "lg:pt-24",
  },
  {
    id: "graduates",
    stage: "Outcomes",
    verb: "Grow",
    title: "Empowered Youth",
    items: ["Work Experience", "University Graduates", "Community Leaders"],
    art: TreeArt,
    accent: CHART_HEX.tertiary,
    ink: "#13617f",
    tint: CHART_HEX.tertiaryContainer,
    rise: "lg:pt-12",
  },
  {
    id: "cambodia",
    stage: "Impact",
    verb: "Flourish",
    title: "A Better Cambodia",
    items: ["Reduced Youth Poverty", "Civic Participation", "Systemic Change"],
    art: GroveArt,
    accent: CHART_HEX.primary,
    ink: CHART_HEX.primary,
    tint: "#e6eeea",
    rise: "lg:pt-0",
  },
];

export function TheoryOfChange() {
  const [ref, isInView] = useInViewAnimation<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section className="overflow-hidden border-t border-outline-variant/30 bg-background py-20 lg:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="mb-12 lg:mb-4">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-6 bg-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Theory of Change
            </span>
          </div>
          <TextReveal
            as="h2"
            text="How your support creates change."
            className="mb-4 text-[2.5rem] leading-[1.0] tracking-tighter text-primary md:text-[3.5rem]"
          />
          <p className="max-w-2xl text-base font-light leading-relaxed text-on-surface-variant">
            Every dollar donated follows a clear, measurable pathway from input to lasting societal
            impact. This is our accountability framework.
          </p>
        </RevealOnScroll>

        {/* Growth journey: a rising path on wide screens, a vertical one on phones. */}
        <div ref={ref} className="relative">
          {/* The path passes through the centre of each illustration. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 240"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-60 w-full transition-[clip-path] duration-[1600ms] ease-out motion-reduce:transition-none lg:block"
            style={{ clipPath: isInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
          >
            <defs>
              <linearGradient
                id="growth-path"
                x1="0"
                y1="0"
                x2="800"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.12" stopColor={CHART_HEX.primary} />
                <stop offset="0.38" stopColor={CHART_HEX.secondary} />
                <stop offset="0.62" stopColor={CHART_HEX.tertiary} />
                <stop offset="0.88" stopColor={CHART_HEX.primary} />
              </linearGradient>
            </defs>
            <path
              d="M100 192 C200 192 200 144 300 144 C400 144 400 96 500 96 C600 96 600 48 700 48"
              fill="none"
              stroke="url(#growth-path)"
              strokeWidth="4"
              strokeDasharray="2 11"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ol
            aria-label="How support moves from inputs to impact"
            className="relative flex flex-col gap-6 lg:grid lg:grid-cols-4 lg:gap-0"
          >
            {STAGES.map((item, i) => {
              const Art = item.art;
              const isLast = i === STAGES.length - 1;

              return (
                <li
                  key={item.id}
                  className={cn(
                    "group relative flex items-start gap-4 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:flex-col lg:items-center lg:gap-5 lg:px-3",
                    isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                    item.rise,
                  )}
                  style={{ transitionDelay: `${i * 220}ms` }}
                >
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-6 left-8 top-16 border-l-2 border-dashed lg:hidden"
                      style={{ borderColor: item.accent }}
                    />
                  )}

                  <div
                    aria-hidden="true"
                    className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full border-2 bg-surface shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100 motion-reduce:transition-none lg:size-24"
                    style={{ borderColor: item.accent, color: item.accent }}
                  >
                    <Art />
                  </div>

                  <div
                    className={cn(
                      "relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border p-5 shadow-sm transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-ambient motion-reduce:group-hover:translate-y-0 motion-reduce:transition-none lg:w-full lg:p-6",
                      isLast
                        ? "border-primary bg-primary text-on-primary"
                        : "border-outline-variant/40 bg-surface text-on-surface",
                    )}
                  >
                    <p
                      className="mb-2 text-xs font-bold uppercase tracking-[0.18em]"
                      style={{ color: isLast ? CHART_HEX.secondaryContainer : item.ink }}
                    >
                      {item.verb} · {item.stage}
                    </p>
                    <h3 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                      {item.title}
                    </h3>
                    <ul className="relative z-10 flex flex-wrap gap-2">
                      {item.items.map((entry) => (
                        <li
                          key={entry}
                          className={cn(
                            "rounded-full px-3 py-1 text-sm leading-snug",
                            isLast ? "bg-white/15 text-on-primary" : "text-on-surface",
                          )}
                          style={isLast ? undefined : { backgroundColor: item.tint }}
                        >
                          {entry}
                        </li>
                      ))}
                    </ul>
                    {/* Step number: fills the extra height of the taller steps. */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none mt-auto hidden select-none self-end pt-4 text-7xl font-extrabold leading-none opacity-15 lg:block"
                      style={{ color: isLast ? "#ffffff" : item.accent }}
                    >
                      {i + 1}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom attribution */}
        <RevealOnScroll className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/30 pt-6">
          <p className="text-xs font-light text-on-surface-variant">
            Based on the Logical Framework Approach (LFA) — the international standard for NGO
            impact reporting.
          </p>
          <Link
            href="/about/financials"
            className="flex min-h-10 items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary hover:underline"
          >
            View Full Financials
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* Small drawings of the four growth stages. They take the stage colour. */

function Art({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="size-11 lg:size-16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function SeedArt() {
  return (
    <Art>
      <path
        d="M32 8c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <ellipse cx="32" cy="43" rx="7" ry="5" fill="currentColor" transform="rotate(-18 32 43)" />
      <path d="M8 52c8-5 16-6 24-6s16 1 24 6" />
    </Art>
  );
}

function SproutArt() {
  return (
    <Art>
      <path d="M32 50V30" />
      <path d="M32 34c-1-9-8-14-18-13 1 9 8 14 18 13Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M32 29c1-10 8-16 18-15-1 10-8 16-18 15Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M10 53c7-3 15-4 22-4s15 1 22 4" />
    </Art>
  );
}

function TreeArt() {
  return (
    <Art>
      <path
        d="M20 38a11 11 0 0 1-3-21 15 15 0 0 1 29-1 11 11 0 0 1-1 22Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M32 54V28M32 40l-8-8M32 35l8-8" />
      <path d="M18 55h28" />
    </Art>
  );
}

function GroveArt() {
  return (
    <Art>
      <circle
        cx="49"
        cy="13"
        r="6"
        stroke={CHART_HEX.secondary}
        fill={CHART_HEX.secondaryContainer}
      />
      <circle cx="29" cy="25" r="13" fill="currentColor" fillOpacity="0.2" />
      <circle cx="13" cy="39" r="8" fill="currentColor" fillOpacity="0.35" />
      <circle cx="48" cy="37" r="9" fill="currentColor" fillOpacity="0.35" />
      <path d="M29 54V25M13 54V39M48 54V37M29 41l-6-6M5 55h54" />
    </Art>
  );
}
