import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, PhotoPrint } from "@/shared/components/editorial";
import type { Center } from "@/shared/constants/centers";
import { cn } from "@/shared/lib/utils";
import { PROGRAM_ACCENT } from "@/features/Static/programs/components/ProgramBlock";

/** A center's temporary photo, marked so nobody takes it for a photo of that center. */
export function CenterPhoto({ center, tilt }: { center: Center; tilt: "left" | "right" }) {
  return (
    <div className="relative">
      <PhotoPrint
        src={center.photo.src}
        alt={center.photo.alt}
        ratio="aspect-[4/3]"
        sizes="(min-width: 1024px) 45vw, 100vw"
        tilt={tilt}
      />
      <TemporaryTag />
    </div>
  );
}

export function TemporaryTag() {
  return (
    <p className="absolute bottom-5 left-5 rounded-full bg-surface/95 px-3 py-1 text-xs font-bold text-on-surface shadow">
      Temporary photo
    </p>
  );
}

/** One center on /community-centers, swapping photo and text sides from block to block. */
export function CenterBlock({ center, flip }: { center: Center; flip: boolean }) {
  const accent = PROGRAM_ACCENT[center.tone];
  return (
    <article
      id={center.slug}
      aria-labelledby={`${center.slug}-title`}
      className="relative grid scroll-mt-28 grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
    >
      <RevealOnScroll
        x={flip ? 40 : -40}
        className={cn("relative lg:col-span-6", flip && "lg:order-last")}
      >
        <div
          aria-hidden="true"
          className={cn(
            "absolute -z-10 aspect-square w-2/5 rounded-full opacity-70",
            flip ? "-right-6 -top-6" : "-bottom-6 -left-6",
            accent,
          )}
        />
        <CenterPhoto center={center} tilt={flip ? "right" : "left"} />
        {/* The center's short name as a round stamp. */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-6 flex size-24 items-center justify-center rounded-full border-4 border-dashed border-surface text-2xl font-extrabold tracking-tight shadow-lg sm:size-28 sm:text-3xl",
            flip ? "-left-2 -rotate-6" : "-right-2 rotate-6",
            accent,
          )}
        >
          {center.short}
        </span>
      </RevealOnScroll>

      <div className="relative lg:col-span-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-0 select-none font-[family-name:var(--font-playfair-display)] text-[9rem] italic leading-none text-primary/[0.07] lg:-top-20 lg:text-[12rem]"
        >
          {center.number}
        </span>
        <Kicker>{center.label}</Kicker>
        <h2
          id={`${center.slug}-title`}
          className="text-balance text-[2.25rem] font-semibold leading-[1.05] tracking-tighter text-on-surface sm:text-5xl"
        >
          {center.name}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant">
          {center.summary}
        </p>

        {center.highlights.length > 0 ? (
          <ul className="mt-8 flex flex-wrap gap-2">
            {center.highlights.map((highlight) => (
              <li
                key={highlight.text}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary/10 px-4 text-sm font-semibold text-primary"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
                  {highlight.icon}
                </span>
                {highlight.text}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 flex max-w-md items-center gap-4 rounded-md border-2 border-dashed border-primary/40 bg-surface p-4 text-sm font-medium text-on-surface">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[36px]! text-primary"
            >
              eco
            </span>
            Lessons and activities are to be confirmed.
          </p>
        )}

        <Link
          href={center.href}
          className={cn(
            "group mt-10 inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-base font-bold shadow-[0_12px_24px_-14px_rgb(17_20_19/0.6)] transition-[translate,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5",
            accent,
          )}
        >
          Explore {center.short}
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[22px]! transition-[translate] motion-safe:group-hover:translate-x-1"
          >
            arrow_forward
          </span>
        </Link>
      </div>
    </article>
  );
}
