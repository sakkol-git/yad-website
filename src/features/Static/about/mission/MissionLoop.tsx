import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Kicker, Mark, PhotoPrint, Statement } from "@/shared/components/editorial";
import { MISSION_PILLARS, type MissionPillar } from "@/shared/constants/about";
import { cn } from "@/shared/lib/utils";

const ACCENT = {
  forest: {
    badge: "bg-primary text-on-primary",
    soft: "bg-primary-fixed/45 text-primary",
    rule: "bg-primary",
  },
  saffron: {
    badge: "bg-secondary-fixed text-on-secondary-fixed",
    soft: "bg-secondary-container text-on-secondary-container",
    rule: "bg-secondary-fixed",
  },
} as const;

/**
 * The mission as a loop: one half carries young people into education, the other carries what
 * they learn back to communities. The drawing names both halves; the lists beside it carry the
 * brochure's commitments, so nothing depends on the drawing.
 */
function LoopGraphic() {
  return (
    <figure className="relative mx-auto aspect-square w-full max-w-[24rem]">
      <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 size-full">
        {/* Soft sun behind the centre */}
        <circle cx="200" cy="200" r="104" className="fill-secondary-container" />
        <circle
          cx="200"
          cy="200"
          r="126"
          className="fill-none stroke-primary/25"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        {/* Access to education: up the left side */}
        <path
          d="M178 362 A 162 162 0 0 1 178 38"
          className="fill-none stroke-primary"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <g>
          <circle cx="38" cy="200" r="20" className="fill-cream stroke-primary" strokeWidth="5" />
          <path
            d="M38 210 V190 M30 197 L38 189 L46 197"
            className="fill-none stroke-primary"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* Serving our communities: down the right side */}
        <path
          d="M222 38 A 162 162 0 0 1 222 362"
          className="fill-none stroke-secondary-fixed"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <g>
          <circle
            cx="362"
            cy="200"
            r="20"
            className="fill-cream stroke-secondary-fixed"
            strokeWidth="5"
          />
          <path
            d="M362 190 V210 M354 203 L362 211 L370 203"
            className="fill-none stroke-on-secondary-fixed"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Stations at the top and bottom of the loop */}
      <span className="absolute left-1/2 top-[1.5%] flex -translate-x-1/2 flex-col items-center gap-1">
        <span
          aria-hidden="true"
          className="flex size-14 items-center justify-center rounded-full border-4 border-cream bg-surface-container-lowest text-primary shadow-md"
        >
          <span className="material-symbols-outlined text-[28px]!">school</span>
        </span>
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-primary">
          Education
        </span>
      </span>
      <span className="absolute bottom-[1.5%] left-1/2 flex -translate-x-1/2 flex-col-reverse items-center gap-1">
        <span
          aria-hidden="true"
          className="flex size-14 items-center justify-center rounded-full border-4 border-cream bg-surface-container-lowest text-secondary-text shadow-md"
        >
          <span className="material-symbols-outlined text-[28px]!">diversity_3</span>
        </span>
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-secondary-text">
          Communities
        </span>
      </span>

      {/* Centre: the vision the loop serves */}
      <figcaption className="absolute inset-[27%] flex flex-col items-center justify-center text-center">
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary">
          Our vision
        </span>
        <span className="mt-1 font-[family-name:var(--font-playfair-display)] text-[clamp(1.5rem,6vw,2rem)] italic leading-none text-primary">
          Future leaders
        </span>
        <span className="mt-2 text-xs leading-snug text-on-surface-variant">
          who drive positive change in society
        </span>
      </figcaption>
    </figure>
  );
}

function PillarColumn({ pillar, index }: { pillar: MissionPillar; index: number }) {
  const accent = ACCENT[pillar.accent];
  const headingId = `mission-${pillar.id}`;
  return (
    <section aria-labelledby={headingId} className="flex flex-col">
      <div className="mb-6 flex items-center gap-4">
        <span
          aria-hidden="true"
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-full text-xl font-extrabold",
            accent.badge,
          )}
        >
          {index + 1}
        </span>
        <div>
          <p className={cn("w-fit rounded-full px-2.5 py-0.5 text-xs font-bold", accent.soft)}>
            {pillar.direction}
          </p>
          <h3
            id={headingId}
            className="mt-1.5 text-balance text-2xl font-medium leading-tight tracking-tight text-on-surface"
          >
            {pillar.title}
          </h3>
        </div>
      </div>

      <StaggerGroup y={20} className="flex flex-col gap-4">
        {pillar.commitments.map((commitment) => (
          <article
            key={commitment.title}
            className="relative overflow-hidden rounded-md border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-[0_14px_30px_-22px_rgb(17_20_19/0.45)] sm:p-6"
          >
            <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-1", accent.rule)} />
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full",
                  accent.soft,
                )}
              >
                <span className="material-symbols-outlined text-[22px]!">{commitment.icon}</span>
              </span>
              <div className="min-w-0">
                <h4 className="text-lg font-semibold leading-snug text-on-surface">
                  {commitment.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
                  {commitment.text}
                </p>
                {commitment.link && (
                  <Link
                    href={commitment.link.href}
                    className="group/link mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline decoration-2 underline-offset-4"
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
            </div>
          </article>
        ))}
      </StaggerGroup>

      <PhotoPrint
        {...pillar.photo}
        caption={pillar.photo.caption ?? pillar.photo.alt}
        ratio="aspect-[4/3]"
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 60vw, 90vw"
        tilt={index === 0 ? "left" : "right"}
        className="mx-auto mt-10 w-full max-w-sm"
      />
    </section>
  );
}

/** About › Mission & vision: the two-part mission statement around the loop it forms. */
export function MissionLoop() {
  const [access, impact] = MISSION_PILLARS;
  return (
    <section aria-labelledby="mission-heading" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto mb-14 max-w-3xl text-center lg:mb-20">
          <Kicker className="justify-center">Our mission statement</Kicker>
          <Statement id="mission-heading" className="scroll-mt-28">
            Expanding education. Building <Mark accent>community leadership</Mark>.
          </Statement>
          <p className="mt-6 text-lg leading-relaxed text-on-surface-variant">
            YAD expands access to education and develops young leaders through housing, training and
            service in disadvantaged communities.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-x-8 xl:grid-cols-[minmax(0,1fr)_24rem_minmax(0,1fr)] xl:gap-x-14">
          {/* The loop leads up to 1279px; from 1280px it stays in view between the columns. */}
          <div className="md:col-span-2 xl:sticky xl:top-32 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:self-start">
            <LoopGraphic />
          </div>
          <div className="xl:col-start-1 xl:row-start-1">
            <PillarColumn pillar={access} index={0} />
          </div>
          <div className="xl:col-start-3 xl:row-start-1 xl:mt-24">
            <PillarColumn pillar={impact} index={1} />
          </div>
        </div>
      </div>
    </section>
  );
}
