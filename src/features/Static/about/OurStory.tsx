import { TextReveal } from "@/shared/components/animations/TextReveal";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { CHART_HEX } from "@/shared/constants/infographic-tokens";

const ERAS = [
  {
    period: "Our beginnings",
    label: "Educational access",
    title: "A decade of community work",
    abbr: "YAD",
    description:
      "YAD grew out of a decade of work expanding educational access for children and young people in Cambodia.",
    stat: "Education",
    statLabel: "Access and opportunity",
    programs: ["English", "Life skills", "Community learning"],
  },
  {
    period: "Our approach",
    label: "Service learning",
    title: "Learning through community service",
    abbr: "DYTP",
    description:
      "Dormitory residents gain leadership and work experience while serving as teaching assistants in local communities.",
    stat: "Service",
    statLabel: "Leadership in practice",
    programs: ["Housing", "Leadership", "Teaching experience"],
  },
  {
    period: "Our purpose",
    label: "Youth development",
    title: "Youth Advancement for Development Organization",
    abbr: "YAD",
    description:
      "An independent Cambodian NGO supporting youth through education, housing, training and opportunities to serve their communities.",
    stat: "Leadership",
    statLabel: "Positive change",
    programs: ["Digital literacy", "University education", "Community learning"],
  },
];

export function OurStory() {
  return (
    <section
      id="our-history"
      className="bg-background py-20 lg:py-32 border-t border-outline-variant/30"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <RevealOnScroll className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-outline-variant/30 pb-8">
          <TextReveal
            as="h2"
            text="Our evolution."
            className="text-[2.5rem] md:text-[3.5rem] text-on-surface tracking-tighter leading-[1.0] max-w-md"
          />
          <p className="text-base text-on-surface-variant font-light max-w-sm leading-relaxed">
            From grassroots community education to a comprehensive empowerment network — our journey
            defined by a singular commitment.
          </p>
        </RevealOnScroll>

        {/* Timeline Grid */}
        <div className="relative">
          {/* SVG vertical spine — desktop only */}
          <div
            aria-hidden="true"
            className="story-spine absolute left-1/2 top-0 bottom-0 hidden w-[2px] -translate-x-1/2 rounded-full pointer-events-none md:block"
            style={{ backgroundColor: CHART_HEX.primary }}
          />

          {/* Mobile: simple left-border line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-[2px] md:hidden"
            style={{ backgroundColor: `${CHART_HEX.outlineVariant}` }}
          />

          <div className="space-y-16 lg:space-y-24">
            {ERAS.map((era, i) => {
              const isRight = i % 2 === 0; // Desktop: alternates left/right
              return (
                <div key={era.abbr} className="relative">
                  {/* Desktop layout: alternating sides */}
                  <div
                    className={`hidden md:grid grid-cols-2 gap-16 items-center ${isRight ? "" : ""}`}
                  >
                    {/* Left content (or spacer) */}
                    <div className={isRight ? "text-right" : "col-start-2 row-start-1"}>
                      {isRight && (
                        <RevealOnScroll x={-40} duration={0.8} className="inline-block text-right">
                          <EraCard era={era} align="right" />
                        </RevealOnScroll>
                      )}
                    </div>

                    {/* Center node */}
                    <RevealOnScroll
                      scale={0}
                      y={0}
                      duration={0.6}
                      className={`${isRight ? "col-start-2" : "col-start-1"} absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`}
                    >
                      <svg width="48" height="48" viewBox="0 0 48 48" className="overflow-visible">
                        {/* Pulse ring */}
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          fill={CHART_HEX.primaryContainer}
                          opacity="0.25"
                          className="impact-node-pulse"
                          style={{ transformOrigin: "24px 24px" }}
                        />
                        {/* Solid node */}
                        <circle
                          cx="24"
                          cy="24"
                          r="10"
                          fill={CHART_HEX.primary}
                          stroke={CHART_HEX.primaryContainer}
                          strokeWidth="3"
                        />
                        {/* Year label */}
                        <text
                          x={isRight ? 52 : -4}
                          y="28"
                          textAnchor={isRight ? "start" : "end"}
                          fontSize="16"
                          fontWeight="700"
                          fontFamily="inherit"
                          fill={CHART_HEX.onSurface}
                          letterSpacing="0.1em"
                        >
                          {era.period.split("—")[0].trim()}
                        </text>
                      </svg>
                    </RevealOnScroll>

                    {/* Right content (or spacer) */}
                    <div className={isRight ? "hidden" : "col-start-2"}>
                      <RevealOnScroll x={40} duration={0.8}>
                        <EraCard era={era} align="left" />
                      </RevealOnScroll>
                    </div>
                  </div>

                  {/* Mobile layout: single column with left border */}
                  <div className="flex gap-8 md:hidden pl-20">
                    {/* Mobile node */}
                    <div className="absolute left-8 top-1 -translate-x-1/2">
                      <svg width="24" height="24" viewBox="0 0 24 24">
                        <circle
                          cx="12"
                          cy="12"
                          r="7"
                          fill={CHART_HEX.primary}
                          stroke={CHART_HEX.primaryContainer}
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>
                    <div>
                      <EraCard era={era} align="left" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Era Content Card ──────────────────────────────────────────────────────────
function EraCard({ era, align }: { era: (typeof ERAS)[number]; align: "left" | "right" }) {
  return (
    <div className={`max-w-lg ${align === "right" ? "ml-auto" : ""}`}>
      {/* Label + Period */}
      <div
        className={`flex items-center gap-3 mb-3 ${align === "right" ? "flex-row-reverse" : ""}`}
      >
        <span className="kicker-label text-primary">{era.label}</span>
        <div className="flex-1 h-[1px] bg-outline-variant/30" />
        <span className="text-xs tabular-nums font-light text-on-surface-variant">
          {era.period}
        </span>
      </div>

      {/* ABbr Badge */}
      <span className="inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 border border-primary/30 text-primary mb-4 rounded-sm">
        {era.abbr}
      </span>

      {/* Title */}
      <h3
        className={`text-2xl md:text-3xl text-on-surface tracking-tight leading-tight mb-3 ${align === "right" ? "text-right" : ""}`}
      >
        {era.title}
      </h3>

      {/* Description */}
      <p
        className={`text-sm text-on-surface-variant font-light leading-relaxed mb-5 ${align === "right" ? "text-right" : ""}`}
      >
        {era.description}
      </p>

      {/* Stat badge */}
      <div className={`flex items-center gap-4 mb-5 ${align === "right" ? "justify-end" : ""}`}>
        <span className="text-3xl font-light tabular-nums text-primary tracking-tighter">
          {era.stat}
        </span>
        <span className="text-xs text-on-surface-variant font-light">{era.statLabel}</span>
      </div>

      {/* Program pills */}
      <div className={`flex flex-wrap gap-2 ${align === "right" ? "justify-end" : ""}`}>
        {era.programs.map((p) => (
          <span
            key={p}
            className="kicker-label px-2.5 py-1 bg-primary-container/20 text-on-primary-container rounded-sm"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
