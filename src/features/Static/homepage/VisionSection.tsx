import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { cn } from "@/shared/lib/utils";

/** The three core initiatives, worded as in the brochures (docs/documents/CORE.md). */
const INITIATIVES = [
  {
    number: "01",
    icon: "apartment",
    title: "Dormitory and Youth Training Program",
    short: "DYTP",
    description:
      "Safe housing, scholarships and extensive life skills training for promising and talented university students from remote provinces.",
    audience: "University students",
    href: "/programs/dltc",
    card: "bg-primary text-on-primary",
    muted: "text-on-primary/85",
    badge: "bg-white/15 text-on-primary",
    tilt: "-rotate-2",
    tape: "rotate-3",
  },
  {
    number: "02",
    icon: "computer",
    title: "Digital Innovation & IT Literacy",
    short: "Digital",
    description:
      "Computer access, digital literacy, mentorship and life skills for high school students.",
    audience: "High school students",
    href: "/programs",
    card: "bg-secondary-container text-on-secondary-container",
    muted: "text-on-secondary-container/90",
    badge: "bg-white/70 text-on-secondary-container",
    tilt: "rotate-[1.5deg] lg:mt-10",
    tape: "-rotate-2",
  },
  {
    number: "03",
    icon: "diversity_3",
    title: "Community Children & Youth Education",
    short: "Community",
    description:
      "English, computer classes, library activities, basic health education and recreation for community children and youth.",
    audience: "Community children & youth",
    href: "/programs/community-schools",
    card: "bg-tertiary-container text-on-tertiary-container",
    muted: "text-on-tertiary-container/90",
    badge: "bg-white/70 text-on-tertiary-container",
    tilt: "-rotate-1",
    tape: "rotate-2",
  },
] as const;

/**
 * Homepage mission: one oversized statement with hand-drawn marks, the story in two short
 * paragraphs, then the three core initiatives as taped cards along a dashed path.
 * Server-rendered; the marks draw themselves with CSS scroll-driven animation where supported.
 */
export function VisionSection() {
  return (
    <section
      aria-labelledby="mission-heading"
      className="relative overflow-hidden bg-background py-24 lg:py-32"
    >
      {/* Soft background shapes echoing the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-secondary-fixed/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full bg-tertiary-fixed/30 blur-3xl"
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Statement */}
        <RevealOnScroll>
          <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden="true" className="krama inline-block h-4 w-4 rounded-sm" />
            Our mission
          </p>
        </RevealOnScroll>

        <h2
          id="mission-heading"
          className="max-w-5xl text-[2.6rem] font-light leading-[1.05] tracking-tighter text-on-surface sm:text-6xl lg:text-[5.25rem]"
        >
          Expand{" "}
          <span className="mission-marker font-[family-name:var(--font-playfair-display)] italic text-primary">
            educational access
          </span>{" "}
          and build{" "}
          <span className="relative font-medium text-primary underline decoration-secondary decoration-2 underline-offset-8 sm:inline-block sm:whitespace-nowrap sm:no-underline">
            community leadership
            <svg
              aria-hidden="true"
              viewBox="0 0 400 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-[4%] -top-[14%] hidden h-[128%] w-[108%] text-secondary sm:block"
            >
              <path
                className="mission-circle"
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
          .
        </h2>

        {/* Story */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-outline-variant/40 pt-10 md:grid-cols-12 md:gap-12">
          <RevealOnScroll className="md:col-span-6">
            <p className="text-lg leading-relaxed text-on-surface md:text-xl">
              Youth Advancement for Development Organization (YAD) is an independent Cambodian NGO
              providing education, housing, English language and life skills training, and work
              experience through community service.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="text-base leading-relaxed text-on-surface-variant">
              From teaching Life Skills and English to slum children to providing accommodation,
              Leadership Skills, and university support, our work advances the abilities and
              opportunities of Cambodia&apos;s future leaders.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary underline-offset-4 hover:underline"
            >
              Who we are
              <span aria-hidden="true" className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </RevealOnScroll>
        </div>

        {/* Initiatives */}
        <div className="mt-20 lg:mt-24">
          <div className="mb-10">
            <h3 className="text-2xl font-light tracking-tight text-on-surface md:text-3xl">
              Three core initiatives
            </h3>
          </div>

          <div className="relative">
            {/* Dashed path linking the cards (wide screens) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-28 -translate-y-1/2 text-primary/30 lg:block"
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

            <StaggerGroup
              y={32}
              className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6 lg:gap-10"
            >
              {INITIATIVES.map((item) => (
                <article key={item.number} className={cn("group relative", item.tilt)}>
                  {/* Krama tape */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "krama absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 opacity-90",
                      item.tape,
                    )}
                  />
                  <Link
                    href={item.href}
                    className={cn(
                      "relative flex h-full flex-col overflow-hidden rounded-md p-7 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] transition-[translate,rotate,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-0 group-hover:shadow-[0_28px_50px_-22px_rgb(17_20_19/0.5)] md:p-8",
                      item.card,
                    )}
                  >
                    {/* Large faded number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 -right-2 select-none text-[7rem] font-extrabold leading-none opacity-10"
                    >
                      {item.number}
                    </span>

                    <div className="mb-8 flex items-center justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-14 items-center justify-center rounded-full",
                          item.badge,
                        )}
                      >
                        <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest",
                          item.badge,
                        )}
                      >
                        {item.audience}
                      </span>
                    </div>

                    <h4 className="mb-3 text-2xl font-medium leading-tight tracking-tight">
                      {item.title}
                    </h4>
                    <p className={cn("mb-8 text-sm leading-relaxed", item.muted)}>
                      {item.description}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                      Explore {item.short}
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-lg transition-[translate] duration-300 motion-safe:group-hover:translate-x-1"
                      >
                        arrow_forward
                      </span>
                    </span>
                  </Link>
                </article>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
