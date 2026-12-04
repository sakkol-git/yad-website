import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, PAPER_TONES, PhotoPrint } from "@/shared/components/editorial";
import type { MaterialIcon } from "@/shared/constants/material-icons";
import { PROGRAM_OVERVIEW_PHOTOS } from "@/shared/constants/program-photo-stories";
import type { Program } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/components/ui/Button";

/** Accent colour of each program's small details (badges, tiles, path) on the cream page. */
export const PROGRAM_ACCENT: Record<Program["tone"], string> = {
  forest: "bg-primary text-on-primary",
  butter: "bg-secondary-container text-on-secondary-container",
  sky: "bg-tertiary-container text-on-tertiary-container",
  paper: "bg-surface text-on-surface border border-outline-variant/50",
};

/**
 * One program on /programs: its photo and its story side by side, swapping sides from block to
 * block, with a detail that suits the program under the story.
 */
export function ProgramBlock({ program, flip }: { program: Program; flip: boolean }) {
  return (
    <article
      id={program.slug}
      aria-labelledby={`${program.slug}-title`}
      className="relative grid scroll-mt-28 grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
    >
      <RevealOnScroll
        x={flip ? 40 : -40}
        className={cn("relative lg:col-span-6", flip && "lg:order-last")}
      >
        <ProgramVisual program={program} flip={flip} />
      </RevealOnScroll>

      <div className="relative lg:col-span-6">
        {program.number && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-0 select-none font-[family-name:var(--font-playfair-display)] text-[9rem] italic leading-none text-primary/[0.07] lg:-top-20 lg:text-[12rem]"
          >
            {program.number}
          </span>
        )}
        <Kicker>
          {program.label} · {program.audience}
        </Kicker>
        <h2
          id={`${program.slug}-title`}
          className="text-balance text-[2.25rem] font-medium leading-[1.04] tracking-tighter text-on-surface sm:text-5xl"
        >
          {program.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant">
          {program.summary}
        </p>

        <ProgramDetail program={program} />

        <Button className="group mt-10" asChild>
          <Link href={program.href}>
            Explore {program.short}
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px]! transition-[translate] motion-safe:group-hover:translate-x-1"
            >
              arrow_forward
            </span>
          </Link>
        </Button>
      </div>
    </article>
  );
}

/** The photo, dressed differently for each program. */
function ProgramVisual({ program, flip }: { program: Program; flip: boolean }) {
  const tilt = flip ? "right" : "left";
  const photo = PROGRAM_OVERVIEW_PHOTOS[program.slug];
  const print = (
    <PhotoPrint
      src={photo.src}
      alt={photo.alt}
      ratio="aspect-[4/3]"
      sizes="(min-width: 1024px) 45vw, 100vw"
      tilt={tilt}
    />
  );

  if (program.slug === "digital-literacy") {
    // A laptop-style frame: the program is about screens.
    return (
      <div className="relative">
        <div className="relative rounded-md bg-on-surface p-2 shadow-[0_28px_60px_-28px_rgb(17_20_19/0.6)] md:rotate-1 sm:p-3">
          <div aria-hidden="true" className="mb-2 flex items-center gap-1.5 px-1 sm:mb-3">
            <span className="size-2.5 rounded-full bg-coral" />
            <span className="size-2.5 rounded-full bg-secondary-container" />
            <span className="size-2.5 rounded-full bg-primary-fixed" />
          </div>
          <PhotoPrint
            src={photo.src}
            alt={photo.alt}
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 45vw, 100vw"
            tilt="none"
            tape={false}
            className="rounded-sm border-0 p-0 shadow-none sm:p-0"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute -bottom-6 -right-3 flex size-28 md:rotate-3 flex-col items-center justify-center rounded-full bg-secondary-container text-center text-on-secondary-container shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] sm:size-32"
        >
          <span className="text-xs font-bold uppercase tracking-widest">Grades</span>
          <span className="text-3xl font-extrabold tracking-tight">10–12</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={cn(
          "absolute -z-10 aspect-square w-2/5 rounded-full opacity-70",
          flip ? "-right-6 -top-6" : "-left-6 -bottom-6",
          program.tone === "paper" ? "bg-secondary-fixed/60" : PROGRAM_ACCENT[program.tone],
        )}
      />
      {print}
      {program.figure && (
        <p
          className={cn(
            "absolute -bottom-6 hidden max-w-[12rem] rounded-md px-5 py-3 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] md:-rotate-2 sm:block",
            flip ? "left-4" : "right-4",
            program.tone === "paper" ? "bg-primary text-on-primary" : PROGRAM_ACCENT[program.tone],
          )}
        >
          <span className="block font-[family-name:var(--font-playfair-display)] text-4xl italic leading-none">
            {program.figure.value}
          </span>
          <span className="mt-1 block text-xs font-semibold leading-snug">
            {program.figure.unit}
          </span>
        </p>
      )}
    </div>
  );
}

const PORRIDGE_STEPS: { label: string; icon: MaterialIcon; bowl: string }[] = [
  { label: "Cook", icon: "soup_kitchen", bowl: PROGRAM_ACCENT.butter },
  { label: "Share", icon: "restaurant", bowl: PROGRAM_ACCENT.forest },
  { label: "Learn", icon: "auto_stories", bowl: PROGRAM_ACCENT.sky },
  { label: "Clean up", icon: "cleaning_services", bowl: "bg-primary-fixed text-on-primary-fixed" },
];

/**
 * The four porridge activities as a trail of bowls: each sits higher or lower than the last,
 * joined by a dashed path, with steam rising from the cooking pot.
 */
function PorridgeSteps() {
  return (
    <div className="relative mt-12">
      {/* Runs through the middle of each bowl: x at each column's centre, y following the zigzag. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 hidden h-30 w-full text-primary/40 sm:block"
      >
        <path
          d="M50 48 C 90 48, 110 80, 150 80 S 210 48, 250 48 S 310 80, 350 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="2 10"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="relative grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 sm:gap-x-0">
        {PORRIDGE_STEPS.map((step, i) => (
          <li
            key={step.label}
            className={cn(
              "group/step relative flex flex-col items-center text-center",
              i % 2 && "sm:mt-8",
            )}
          >
            {i === 0 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 48 28"
                className="absolute -top-7 left-1/2 h-7 w-12 -translate-x-1/2 text-primary/50"
              >
                <path
                  d="M10 26c-6-7 6-12 0-20M24 26c-6-8 6-15 0-24M38 26c-6-7 6-12 0-20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            )}
            <span
              aria-hidden="true"
              className={cn(
                "relative flex size-24 items-center justify-center rounded-full border-4 border-surface shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] transition-[translate,rotate] duration-300 motion-safe:group-hover/step:-translate-y-1.5 motion-safe:group-hover/step:rotate-6",
                step.bowl,
              )}
            >
              <span className="absolute inset-1.5 rounded-full border-2 border-dashed border-current opacity-30" />
              <span className="material-symbols-outlined text-[44px]!">{step.icon}</span>
            </span>
            <span
              aria-hidden="true"
              className="relative -mt-3 flex size-8 items-center justify-center rounded-full border-2 border-surface bg-coral text-sm font-bold tabular-nums text-on-surface"
            >
              {i + 1}
            </span>
            <span className="mt-2 font-[family-name:var(--font-playfair-display)] text-xl italic text-on-surface">
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The detail under each story: facilities, tools, activities or the four steps of a meal. */
function ProgramDetail({ program }: { program: Program }) {
  if (program.slug === "porridge-nutrition") return <PorridgeSteps />;

  if (program.slug === "community-education") {
    return (
      <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {program.offers.map((offer, i) => (
          <li
            key={offer.text}
            className={cn(
              "flex flex-col items-start gap-2 rounded-md p-3 text-sm font-medium leading-snug",
              i % 2 === 0 ? PROGRAM_ACCENT.sky : "bg-surface text-on-surface",
            )}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[22px]">
              {offer.icon}
            </span>
            {offer.text.split(" for ")[0]}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="mt-8 flex flex-wrap gap-2">
      {program.offers.map((offer) => (
        <li key={offer.text}>
          <PaperChipWithIcon tone={program.tone} icon={offer.icon} text={offer.text} />
        </li>
      ))}
    </ul>
  );
}

function PaperChipWithIcon({
  tone,
  icon,
  text,
}: {
  tone: Program["tone"];
  icon: string;
  text: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold",
        tone === "forest" ? "bg-primary/10 text-primary" : PAPER_TONES[tone].card,
      )}
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
        {icon}
      </span>
      {text}
    </span>
  );
}
