import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { KramaBand, Kicker, Mark, PaperCard, PAPER_TONES } from "@/shared/components/editorial";
import { PURPOSES } from "@/shared/constants/about";
import { cn } from "@/shared/lib/utils";

const PILLAR_STYLE = [
  { tone: "paper", tilt: "left" },
  { tone: "butter", tilt: "right" },
  { tone: "sky", tilt: "slight" },
] as const;

/**
 * About › Core purpose: the page's one forest block. The three pillars are notes pinned to it.
 * Server-rendered, no scroll pinning, so every pillar can be read at once on any screen.
 */
export function CorePurpose() {
  return (
    <section
      aria-labelledby="core-purpose-heading"
      className="relative overflow-hidden bg-primary text-on-primary"
    >
      <KramaBand tone="saffron" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 size-96 rounded-full bg-secondary-fixed/10 blur-3xl"
      />
      <div className="container relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <RevealOnScroll className="mb-16 max-w-4xl lg:mb-20">
          <Kicker tone="light">Core purpose</Kicker>
          <h2
            id="core-purpose-heading"
            className="text-[2.4rem] leading-[1.05] tracking-tighter sm:text-5xl lg:text-6xl"
          >
            Driving sustainable change through three foundational pillars of{" "}
            <Mark accent className="text-on-primary [--mark-ink:rgb(245_200_66/0.35)]">
              youth empowerment
            </Mark>
            .
          </h2>
        </RevealOnScroll>

        <StaggerGroup y={32} className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {PURPOSES.map((purpose, i) => {
            const style = PILLAR_STYLE[i % PILLAR_STYLE.length];
            return (
              <PaperCard
                key={purpose.title}
                tone={style.tone}
                tilt={style.tilt}
                tape
                number={String(i + 1).padStart(2, "0")}
                className={cn(i === 1 && "md:mt-12")}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mb-8 flex size-16 items-center justify-center rounded-full",
                    style.tone === "paper"
                      ? "bg-primary text-on-primary"
                      : PAPER_TONES[style.tone].chip,
                  )}
                >
                  <span className="material-symbols-outlined text-3xl">{purpose.icon}</span>
                </span>
                <h3 className="mb-3 text-2xl font-medium leading-tight tracking-tight">
                  {purpose.title}
                </h3>
                <p className={cn("text-base leading-relaxed", PAPER_TONES[style.tone].muted)}>
                  {purpose.desc}
                </p>
              </PaperCard>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
