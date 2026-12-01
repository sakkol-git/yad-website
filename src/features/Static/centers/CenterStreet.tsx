import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import type { Center } from "@/shared/constants/centers";
import { cn } from "@/shared/lib/utils";
import { CenterDoor } from "./CenterDoor";
import { Button } from "@/shared/components/ui/Button";

/** The centers side by side as buildings on one street, each with its story underneath. */
export function CenterStreet({ centers }: { centers: Center[] }) {
  return (
    <div className="relative">
      {/* Trees and the road, drawn behind the buildings on wide screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden md:block"
      >
        <Tree className="absolute left-[2%] top-40" />
        <Tree className="absolute left-1/2 top-48 -translate-x-1/2 scale-125" />
        <Tree className="absolute right-[2%] top-40" />
      </div>
      <ul className="relative grid gap-20 md:grid-cols-2 md:gap-10 lg:gap-24">
        {centers.map((center, i) => (
          <li key={center.slug} id={center.slug} className="scroll-mt-28">
            <RevealOnScroll y={30} delay={i * 0.1}>
              <CenterDoor center={center} />
            </RevealOnScroll>
            <article
              aria-labelledby={`${center.slug}-title`}
              className="mx-auto mt-10 max-w-md text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {center.label}
              </p>
              <h2
                id={`${center.slug}-title`}
                className="mt-3 text-balance text-3xl font-medium leading-tight tracking-tight text-on-surface sm:text-4xl"
              >
                {center.name}
              </h2>
              <p className="mt-4 leading-relaxed text-on-surface-variant">{center.summary}</p>
              {center.highlights.length > 0 ? (
                <ul className="mt-6 flex flex-wrap justify-center gap-2">
                  {center.highlights.map((highlight) => (
                    <li
                      key={highlight.text}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary/10 px-3 text-sm font-semibold text-primary"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[18px]!">
                        {highlight.icon}
                      </span>
                      {highlight.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border-2 border-dashed border-primary/40 px-4 py-2 text-sm font-semibold text-primary">
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]!">
                    construction
                  </span>
                  Lessons and activities to be confirmed
                </p>
              )}
              <Button className="group mt-8" asChild>
                <Link href={center.href}>
                  Visit {center.short}
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px]! transition-[translate] motion-safe:group-hover:translate-x-1"
                  >
                    arrow_forward
                  </span>
                </Link>
              </Button>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 90" className={cn("h-24 w-16 text-primary/25", className)}>
      <rect
        x="27"
        y="55"
        width="6"
        height="35"
        rx="2"
        className="fill-secondary-text"
        opacity="0.45"
      />
      <circle cx="30" cy="35" r="24" fill="currentColor" />
      <circle cx="18" cy="48" r="14" fill="currentColor" />
      <circle cx="43" cy="47" r="14" fill="currentColor" />
    </svg>
  );
}
