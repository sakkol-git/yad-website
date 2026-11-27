import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HERO_PROGRAMS, HERO_STICKERS } from "@/shared/constants/homepage";
import { HeroCollage } from "./HeroCollage";

/**
 * "Many Hands" hero: real YAD photos as tilted stickers with krama-check tape around a hopeful headline.
 * The headline and actions render without JavaScript and are never hidden by an entrance animation.
 * Motion (sticker pop-in, scribble, scroll drift) only runs when reduced motion is not requested,
 * and nothing loops, so no pause control is needed.
 */

// Position, tilt and drift depth for each sticker, in HERO_STICKERS order.
const STICKER_LAYOUT = [
  // The main sticker sits on top so its caption is never covered.
  { box: "left-[24%] top-[7%] w-[48%] z-[35]", tilt: "-rotate-3", tape: "rotate-2", depth: 0.4 },
  { box: "right-0 top-0 w-[36%] z-10", tilt: "rotate-6", tape: "-rotate-6", depth: 1 },
  { box: "left-0 bottom-[6%] w-[35%] z-30", tilt: "-rotate-[8deg]", tape: "rotate-3", depth: 1.4 },
  { box: "right-[2%] bottom-0 w-[37%] z-20", tilt: "rotate-[4deg]", tape: "-rotate-3", depth: 0.8 },
] as const;

const delay = (seconds: number) => ({ "--enter-delay": `${seconds}s` }) as CSSProperties;

export function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-cream pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-container-max">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Words */}
          <div className="relative z-10 flex flex-col lg:col-span-6">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden="true" className="krama inline-block h-4 w-4 rounded-sm" />
              Youth Advancement for Development
            </p>

            <h1 className="mb-6 text-[2.75rem] font-extrabold leading-[0.95] tracking-tighter text-primary min-[400px]:text-[3.25rem] sm:text-[4rem] lg:text-[4.5rem] xl:text-[5.25rem]">
              Young hands,{" "}
              <span className="font-[family-name:var(--font-playfair-display)] font-medium italic tracking-tight text-on-surface">
                <span className="relative inline-block">
                  bright
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 20"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-[0.22em] w-full text-secondary-fixed"
                  >
                    <path
                      className="hero-scribble"
                      pathLength={1}
                      d="M3 13 C 40 4, 80 18, 120 9 S 180 6, 197 11"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                tomorrows.
              </span>
            </h1>

            <p className="mb-8 max-w-md text-base leading-relaxed text-on-surface-variant md:text-lg">
              Safe housing, education and life skills for young people from remote provinces and
              urban slum communities, so they can build the future they imagine.
            </p>

            <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/donate"
                className="inline-flex min-h-12 items-center rounded-full bg-primary px-8 text-sm font-bold tracking-wide text-on-primary shadow-[4px_4px_0_var(--color-secondary-fixed)] transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-secondary-fixed)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Donate
              </Link>
              <Link
                href="/programs"
                className="group inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-2 underline-offset-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Explore our programs
                <span
                  aria-hidden="true"
                  className="no-underline transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>

            <p className="kicker-label mb-3 text-on-surface-variant">Three ways we help</p>
            <ul className="flex flex-wrap gap-2">
              {HERO_PROGRAMS.map((program) => (
                <li key={program.href}>
                  <Link
                    href={program.href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 text-sm font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${program.dot}`} />
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collage */}
          <HeroCollage className="relative mx-auto aspect-[1/1.02] w-full max-w-[34rem] lg:col-span-6 lg:max-w-none">
            {/* Backdrop shapes */}
            <div
              aria-hidden="true"
              className="absolute top-[12%] right-[-8%] aspect-square w-[72%] rounded-full bg-secondary-fixed/35"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[8%] left-[18%] aspect-square w-[26%] rounded-full bg-tertiary-fixed/60"
            />

            {HERO_STICKERS.map((sticker, i) => {
              const layout = STICKER_LAYOUT[i];
              return (
                <div key={sticker.label} data-depth={layout.depth} className={`absolute ${layout.box}`}>
                  <figure
                    style={delay(0.1 + i * 0.15)}
                    className={`hero-sticker-in relative bg-white p-[4%] pb-[16%] shadow-[0_10px_30px_-12px_rgb(17_20_19/0.35)] transition-[rotate,scale] duration-300 ${layout.tilt} motion-safe:hover:scale-[1.04] motion-safe:hover:rotate-0`}
                  >
                    <span
                      aria-hidden="true"
                      className={`krama absolute -top-[6%] left-1/2 z-10 h-[11%] w-[42%] -translate-x-1/2 opacity-90 ${layout.tape}`}
                    />
                    <div className="relative aspect-[4/5] overflow-hidden bg-primary">
                      <Image
                        src={sticker.src}
                        alt={sticker.alt}
                        fill
                        placeholder="blur"
                        className="object-cover"
                        sizes="(min-width: 1024px) 22vw, 45vw"
                        {...(i === 0 ? { loading: "eager", fetchPriority: "high" } : {})}
                      />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-[3%] text-center font-[family-name:var(--font-playfair-display)] text-[clamp(0.7rem,1.3vw,1.05rem)] italic text-on-surface">
                      {sticker.label}
                    </figcaption>
                  </figure>
                </div>
              );
            })}

            {/* "Hope" in Khmer */}
            <div data-depth={1.8} className="absolute top-[3%] left-[3%] z-40">
              <p
                style={delay(0.8)}
                className="hero-sticker-in -rotate-6 rounded-full bg-coral px-4 py-1.5 text-sm font-bold text-on-surface shadow-[3px_3px_0_var(--color-primary)]"
              >
                <span lang="km" className="font-[family-name:var(--font-kantumruy-pro)]">
                  សង្ឃឹម
                </span>{" "}
                · hope
              </p>
            </div>

            {/* Doodles */}
            <svg
              aria-hidden="true"
              data-depth={2}
              viewBox="0 0 64 64"
              className="absolute top-[1%] right-[33%] z-30 w-[12%] text-secondary"
            >
              <circle cx="32" cy="32" r="11" fill="currentColor" />
              <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                <path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7" />
              </g>
            </svg>
            <svg
              aria-hidden="true"
              data-depth={1.6}
              viewBox="0 0 48 44"
              className="absolute bottom-[3%] left-[42%] z-40 w-[8%] -rotate-12 text-coral"
            >
              <path
                fill="currentColor"
                d="M24 42S2 29 2 14.5C2 7.6 7.4 2 14 2c4.3 0 7.9 2.3 10 5.8C26.1 4.3 29.7 2 34 2c6.6 0 12 5.6 12 12.5C46 29 24 42 24 42z"
              />
            </svg>
            <svg
              aria-hidden="true"
              data-depth={1.2}
              viewBox="0 0 80 30"
              className="absolute top-[44%] left-[1%] z-10 w-[14%] text-tertiary"
            >
              <path
                d="M3 15c8-10 14-10 19 0s11 10 19 0 11-10 19 0 11 10 17 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </HeroCollage>
        </div>
      </div>

      {/* Krama band closing the hero */}
      <div
        aria-hidden="true"
        className="krama absolute inset-x-0 bottom-0 h-3 [--krama-ink:rgb(232_104_74/0.55)]"
      />
    </section>
  );
}
