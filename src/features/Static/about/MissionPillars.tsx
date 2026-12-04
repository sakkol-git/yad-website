import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Kicker, Mark, PaperCard, PAPER_TONES, Statement } from "@/shared/components/editorial";
import { MISSION_PILLARS } from "@/shared/constants/about";
import { cn } from "@/shared/lib/utils";

const PILLAR_STYLE = [
  { tone: "forest", tilt: "left" },
  { tone: "butter", tilt: "right" },
] as const;

/**
 * About › Mission & vision: the brochure's two mission pillars as two taped cards. Each
 * commitment links to the program that carries it out, where one clearly does.
 */
export function MissionPillars() {
  return (
    <section aria-labelledby="mission-heading" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-14 max-w-3xl lg:mb-20">
          <Kicker>Our mission statement</Kicker>
          <Statement id="mission-heading">
            How we work toward our <Mark accent>vision</Mark>.
          </Statement>
          <p className="mt-6 text-lg leading-relaxed text-on-surface-variant">
            Our mission has two parts: opening the way to education, and turning that education into
            leadership that serves communities.
          </p>
        </RevealOnScroll>

        <StaggerGroup y={32} className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {MISSION_PILLARS.map((pillar, i) => {
            const style = PILLAR_STYLE[i % PILLAR_STYLE.length];
            const tone = PAPER_TONES[style.tone];
            return (
              <PaperCard
                key={pillar.title}
                tone={style.tone}
                tilt={style.tilt}
                tape
                number={String(i + 1)}
                className={cn("md:[&>div]:p-10 xl:[&>div]:p-12", i === 1 && "md:mt-16")}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mb-8 flex size-16 items-center justify-center rounded-full",
                    tone.chip,
                  )}
                >
                  <span className="material-symbols-outlined text-[32px]!">{pillar.icon}</span>
                </span>
                <h3 className="text-balance text-3xl font-medium leading-tight tracking-tight">
                  {pillar.title}
                </h3>
                <ul className="mt-8 flex flex-col gap-6">
                  {pillar.commitments.map((commitment) => (
                    <li key={commitment.text} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full",
                          tone.chip,
                        )}
                      >
                        <span className="material-symbols-outlined text-[20px]!">
                          {commitment.icon}
                        </span>
                      </span>
                      <div className="min-w-0 pt-1.5">
                        <p className="leading-relaxed">{commitment.text}</p>
                        {commitment.link && (
                          <Link
                            href={commitment.link.href}
                            className="group/link relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline decoration-2 underline-offset-4"
                          >
                            {commitment.link.label}
                            <span
                              aria-hidden="true"
                              className="material-symbols-outlined text-lg transition-[translate] motion-safe:group-hover/link:translate-x-1"
                            >
                              arrow_right_alt
                            </span>
                          </Link>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </PaperCard>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
