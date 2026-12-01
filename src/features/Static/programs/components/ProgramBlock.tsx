import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, PAPER_TONES, PhotoPrint } from "@/shared/components/editorial";
import type { Program } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";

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
  const accent = PROGRAM_ACCENT[program.tone];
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
          className="text-balance text-[2.25rem] font-semibold leading-[1.05] tracking-tighter text-on-surface sm:text-5xl"
        >
          {program.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant">
          {program.summary}
        </p>

        <ProgramDetail program={program} />

        <Link
          href={program.href}
          className={cn(
            "group mt-10 inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-base font-bold shadow-[0_12px_24px_-14px_rgb(17_20_19/0.6)] transition-[translate,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5",
            program.tone === "paper" ? "bg-primary text-on-primary" : accent,
          )}
        >
          Explore {program.short}
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-xl transition-[translate] motion-safe:group-hover:translate-x-1"
          >
            arrow_forward
          </span>
        </Link>
      </div>
    </article>
  );
}

/** The photo, dressed differently for each program. */
function ProgramVisual({ program, flip }: { program: Program; flip: boolean }) {
  const tilt = flip ? "right" : "left";
  const print = (
    <PhotoPrint
      src={program.photo.src}
      alt={program.photo.alt}
      ratio="aspect-[4/3]"
      sizes="(min-width: 1024px) 45vw, 100vw"
      tilt={tilt}
    />
  );

  if (program.slug === "digital-literacy") {
    // A laptop-style frame: the program is about screens.
    return (
      <div className="relative">
        <div className="relative rounded-xl bg-on-surface p-2 shadow-[0_24px_48px_-24px_rgb(17_20_19/0.7)] md:rotate-1 sm:p-3">
          <div aria-hidden="true" className="mb-2 flex items-center gap-1.5 px-1 sm:mb-3">
            <span className="size-2.5 rounded-full bg-coral" />
            <span className="size-2.5 rounded-full bg-secondary" />
            <span className="size-2.5 rounded-full bg-primary-fixed" />
          </div>
          <PhotoPrint
            src={program.photo.src}
            alt={program.photo.alt}
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 45vw, 100vw"
            tilt="none"
            tape={false}
            className="rounded-sm border-0 p-0 shadow-none sm:p-0"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute -bottom-6 -right-3 flex size-28 rotate-6 flex-col items-center justify-center rounded-full bg-secondary-container text-center text-on-secondary-container shadow-lg sm:size-32"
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
            "absolute -bottom-6 hidden max-w-[12rem] rotate-[-4deg] rounded-md px-5 py-3 shadow-lg sm:block",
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

/** The detail under each story: facilities, tools, activities or the four steps of a meal. */
function ProgramDetail({ program }: { program: Program }) {
  if (program.slug === "porridge-nutrition") {
    return (
      <ol className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {["Cook", "Share", "Learn", "Clean up"].map((step, i) => (
          <li
            key={step}
            className="relative flex flex-col items-center gap-2 rounded-md border border-dashed border-primary/40 bg-surface px-3 py-4 text-center"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary">
              {i + 1}
            </span>
            <span className="text-sm font-semibold text-on-surface">{step}</span>
          </li>
        ))}
      </ol>
    );
  }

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
