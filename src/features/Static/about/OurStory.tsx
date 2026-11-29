import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PaperCard, PaperChip, PAPER_TONES } from "@/shared/components/editorial";
import { cn } from "@/shared/lib/utils";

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

const ERA_STYLE = [
  { tone: "forest", tilt: "left" },
  { tone: "butter", tilt: "right" },
  { tone: "sky", tilt: "slight" },
] as const;

/**
 * About › Our story: three eras along a dashed spine that draws itself as the section scrolls
 * (desktop), each era a taped paper card on alternating sides.
 */
export function OurStory() {
  return (
    <section id="our-history" className="relative bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-16 grid grid-cols-1 gap-8 md:mb-24 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Kicker>Our story</Kicker>
            <h2 className="text-[2.6rem] leading-[1.02] tracking-tighter text-on-surface sm:text-6xl lg:text-7xl">
              Our{" "}
              <Mark variant="scribble" accent className="text-primary">
                evolution
              </Mark>
              .
            </h2>
          </div>
          <p className="text-base leading-relaxed text-on-surface-variant md:col-span-4 md:col-start-9">
            From grassroots community education to a comprehensive empowerment network — our journey
            defined by a singular commitment.
          </p>
        </RevealOnScroll>

        <div className="relative">
          {/* Dashed spine: down the middle on wide screens, down the left on phones. */}
          <div
            aria-hidden="true"
            className="story-spine pointer-events-none absolute bottom-0 left-5 top-0 border-l-2 border-dashed border-primary/40 md:left-1/2 md:-translate-x-1/2"
          />
          <ol className="relative space-y-16 lg:space-y-24">
            {ERAS.map((era, i) => {
              const style = ERA_STYLE[i % ERA_STYLE.length];
              const onLeft = i % 2 === 0;
              return (
                <li
                  key={era.title}
                  className={cn(
                    "relative grid grid-cols-1 md:grid-cols-2 md:gap-20",
                    i > 0 && "md:-mt-28",
                  )}
                >
                  {/* Node on the spine */}
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-8 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-background bg-secondary-fixed text-sm font-extrabold text-on-secondary-fixed md:left-1/2"
                  >
                    {i + 1}
                  </span>
                  <RevealOnScroll
                    x={onLeft ? -40 : 40}
                    duration={0.8}
                    className={cn("pl-14 md:pl-0", onLeft ? "md:col-start-1" : "md:col-start-2")}
                  >
                    <PaperCard tone={style.tone} tilt={style.tilt} tape>
                      <div className="mb-5 flex flex-wrap items-center gap-2">
                        <PaperChip tone={style.tone}>{era.period}</PaperChip>
                        <PaperChip tone={style.tone}>{era.abbr}</PaperChip>
                      </div>
                      <h3 className="mb-3 text-2xl font-medium leading-tight tracking-tight md:text-3xl">
                        {era.title}
                      </h3>
                      <p
                        className={cn(
                          "mb-6 text-base leading-relaxed",
                          PAPER_TONES[style.tone].muted,
                        )}
                      >
                        {era.description}
                      </p>
                      <p className="mb-5 flex items-baseline gap-3">
                        <span className="font-[family-name:var(--font-playfair-display)] text-3xl italic">
                          {era.stat}
                        </span>
                        <span className={cn("text-sm", PAPER_TONES[style.tone].muted)}>
                          {era.statLabel}
                        </span>
                      </p>
                      <ul
                        className="mt-auto flex flex-wrap gap-2"
                        aria-label={`${era.label} focus`}
                      >
                        {era.programs.map((p) => (
                          <li key={p}>
                            <PaperChip tone={style.tone}>{p}</PaperChip>
                          </li>
                        ))}
                      </ul>
                    </PaperCard>
                  </RevealOnScroll>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
