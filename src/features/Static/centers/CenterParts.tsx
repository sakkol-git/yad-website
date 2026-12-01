import Image from "next/image";
import Link from "next/link";
import { Kicker, KramaBand, Mark, Statement } from "@/shared/components/editorial";
import type { Center } from "@/shared/constants/centers";
import type { ProgramPhoto } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";

/**
 * The center's details as an ID card. The growth meter below sprouts one plant for each detail
 * YAD has confirmed; empty pots are details still to come.
 */
export function CenterIdCard({ center }: { center: Center }) {
  const known = center.facts.filter((fact) => fact.value).length;
  return (
    <div className="relative mx-auto max-w-3xl">
      <span
        aria-hidden="true"
        className="absolute -top-4 left-1/2 z-10 h-8 w-16 -translate-x-1/2 rounded-b-md rounded-t-sm bg-on-surface/80"
      />
      <div className="overflow-hidden rounded-md bg-surface shadow-[0_28px_60px_-28px_rgb(17_20_19/0.6)] md:-rotate-1">
        <div className="krama h-4 [--krama-ink:rgb(15_76_58/0.55)]" aria-hidden="true" />
        <div className="grid gap-0 md:grid-cols-[13rem_1fr]">
          <div
            className={cn(
              "flex flex-row items-center gap-4 p-6 md:flex-col md:items-start md:justify-between md:p-8",
              center.tone === "forest"
                ? "bg-primary text-on-primary"
                : "bg-secondary-container text-on-secondary-container",
            )}
          >
            <span className="text-5xl font-extrabold leading-none tracking-tight">
              {center.short}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-85">
              YAD community center
              <br />
              No. {center.number}
            </span>
          </div>
          <dl className="divide-y divide-dashed divide-outline-variant">
            {center.facts.map((fact) => (
              <div key={fact.label} className="flex items-center gap-4 px-6 py-4 md:px-8">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full",
                    fact.value
                      ? "bg-primary/10 text-primary"
                      : "bg-surface-container text-on-surface-variant",
                  )}
                >
                  <span className="material-symbols-outlined text-[24px]!">{fact.icon}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                    {fact.label}
                  </dt>
                  <dd
                    className={cn(
                      "mt-0.5 leading-snug",
                      fact.value
                        ? "font-semibold text-on-surface"
                        : "font-[family-name:var(--font-playfair-display)] italic text-on-surface-variant",
                    )}
                  >
                    {fact.value ?? "To be confirmed"}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Growth meter */}
      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <div aria-hidden="true" className="flex items-end gap-2 sm:gap-3">
          {center.facts.map((fact) => (
            <span key={fact.label} className="flex flex-col items-center">
              <span
                className={cn(
                  "material-symbols-outlined text-[30px]!",
                  fact.value ? "icon-fill text-primary" : "text-transparent",
                )}
              >
                eco
              </span>
              <span className="h-5 w-9 rounded-b-md rounded-t-sm bg-secondary-text sm:w-11" />
            </span>
          ))}
        </div>
        <p className="text-sm font-semibold text-on-surface-variant">
          {known} of {center.facts.length} details confirmed. More will grow here as YAD shares
          them.
        </p>
      </div>
    </div>
  );
}

/** Children learn and residents teach: the two sides of every center, as a loop. */
export function LearnTeachLoop() {
  return (
    <section
      aria-labelledby="learn-teach"
      className="relative overflow-hidden bg-tertiary-container/60 py-24 lg:py-32"
    >
      <KramaBand tone="forest" className="absolute inset-x-0 top-0" />
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Kicker className="justify-center">Learning through service</Kicker>
          <Statement id="learn-teach">
            Two generations, <Mark variant="circle">one center.</Mark>
          </Statement>
        </div>

        <div className="relative mx-auto mt-16 grid max-w-4xl items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <LoopNode
            icon="child_care"
            title="Children learn"
            text="Community children and youth come to learn, play and be cared for."
            href="/programs/community-education"
            link="Community education"
            tone="bg-surface text-on-surface"
          />
          <div aria-hidden="true" className="flex justify-center text-primary">
            <svg viewBox="0 0 120 120" className="size-24 rotate-90 md:size-32 md:rotate-0">
              <path
                d="M20 45 C 40 10, 80 10, 100 45"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="3 9"
                strokeLinecap="round"
              />
              <path
                d="M92 36 L100 45 L88 47"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M100 75 C 80 110, 40 110, 20 75"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="3 9"
                strokeLinecap="round"
              />
              <path
                d="M28 84 L20 75 L32 73"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <LoopNode
            icon="school"
            title="Residents teach"
            text="Dormitory residents serve as teaching assistants, developing practical leadership skills."
            href="/programs/dytp"
            link="DYTP"
            tone="bg-primary text-on-primary"
          />
        </div>
      </div>
    </section>
  );
}

function LoopNode({
  icon,
  title,
  text,
  href,
  link,
  tone,
}: {
  icon: string;
  title: string;
  text: string;
  href: string;
  link: string;
  tone: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-md px-6 py-10 text-center shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)]",
        tone,
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-20 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container"
      >
        <span className="material-symbols-outlined text-[44px]!">{icon}</span>
      </span>
      <h3 className="mt-5 text-2xl font-medium leading-tight tracking-tight">{title}</h3>
      <p className="mt-2 max-w-xs leading-relaxed opacity-90">{text}</p>
      <Link
        href={href}
        className="mt-4 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4"
      >
        {link}
      </Link>
    </div>
  );
}

/** Photos pegged on a washing line; empty pegs say a photo is coming. */
export function PhotoLine({ photos }: { photos: ProgramPhoto[] }) {
  const slots: (ProgramPhoto | null)[] = photos.length ? photos.slice(0, 3) : [null, null, null];
  return (
    <section aria-labelledby="center-photos" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <Kicker>{photos.length ? "Moments from YAD" : "Photos coming soon"}</Kicker>
        <h2 id="center-photos" className="sr-only">
          Photos
        </h2>
        <div className="relative mt-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 hidden h-14 w-full text-on-surface/40 md:block"
          >
            <path
              d="M0 6 Q 600 70 1200 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ul className="relative grid gap-12 pt-4 md:grid-cols-3 md:gap-8 md:pt-6">
            {slots.map((photo, i) => (
              <li
                key={photo?.alt ?? i}
                className={cn(
                  "relative",
                  i === 0 && "md:-rotate-2",
                  i === 1 && "md:mt-10 md:rotate-1",
                  i === 2 && "md:rotate-[1.5deg]",
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-4 left-1/2 z-10 h-9 w-4 -translate-x-1/2 rounded-sm bg-coral shadow-sm"
                />
                <figure className="rounded-md border border-outline-variant/30 bg-white p-3 pb-10 shadow-[0_18px_40px_-18px_rgb(17_20_19/0.4)]">
                  {photo ? (
                    <div className="relative aspect-square overflow-hidden rounded-sm bg-primary">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover"
                      />
                      <span className="absolute bottom-2 left-2 rounded-full bg-surface/95 px-2 py-0.5 text-xs font-bold text-on-surface">
                        Temporary photo
                      </span>
                    </div>
                  ) : (
                    <div className="flex aspect-square flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed border-primary/30 bg-background">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-[56px]! text-primary/50"
                      >
                        photo_camera
                      </span>
                      <span className="font-semibold text-on-surface-variant">
                        Photo coming soon
                      </span>
                    </div>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
