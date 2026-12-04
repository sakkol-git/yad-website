import Link from "next/link";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PageHero, PaperCard, PhotoPrint } from "@/shared/components/editorial";
import { BreadcrumbSchema } from "@/shared/components/seo/BreadcrumbSchema";
import { PROGRAMS, type Program } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";
import {
  ProgramsGetInvolved,
  ServiceLearning,
} from "@/features/Static/programs/components/ProgramsConnection";
import { REMAINING_PROGRAM_PHOTOS } from "@/shared/constants/program-photo-stories";
import { NUTRITION_PHOTOS } from "@/shared/constants/program-photo-pilot";
import { PhotoAlbum } from "./PhotoAlbum";
import { ProgramSpecial } from "./ProgramSpecials";

/**
 * A program's own page: opening, the brochure's description beside what participants receive,
 * the section that is special to this program, photos, how the programs connect, ways to help
 * and the next program.
 */
export function ProgramDetailPage({ program }: { program: Program }) {
  const photos =
    program.slug === "dytp" || program.slug === "digital-literacy"
      ? REMAINING_PROGRAM_PHOTOS[program.slug]
      : undefined;
  const index = PROGRAMS.indexOf(program);
  const next = PROGRAMS[(index + 1) % PROGRAMS.length];
  const [before, marked, after] = program.titleParts;

  return (
    <main className="overflow-x-clip pb-section-gap">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://yadkh.org" },
          { name: "Programs", url: "https://yadkh.org/programs" },
          { name: program.title, url: `https://yadkh.org${program.href}` },
        ]}
      />
      <PageHero
        kicker={`${program.label} · ${program.audience}`}
        title={
          <>
            {before}
            <Mark>{marked}</Mark>
            {after}
          </>
        }
        intro={program.summary}
        image={photos?.hero ?? program.photo}
      >
        <Link
          href="/programs"
          className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg">
            arrow_back
          </span>
          All programs
        </Link>
      </PageHero>

      {/* About */}
      <section aria-labelledby="program-about" className="bg-background py-24 lg:py-32">
        <div className="container mx-auto grid max-w-container-max gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Kicker>About the program</Kicker>
            <h2
              id="program-about"
              className="text-balance text-3xl font-medium leading-tight tracking-tight text-on-surface sm:text-4xl"
            >
              {program.officialName}
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-on-surface-variant">
              {program.story.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            {program.figure && (
              <p className="mt-10 flex items-center gap-5 border-l-4 border-secondary pl-5">
                <span className="shrink-0 whitespace-nowrap font-[family-name:var(--font-playfair-display)] text-5xl italic leading-none text-primary sm:text-6xl">
                  {program.figure.value}
                </span>
                <span className="max-w-xs text-sm leading-snug text-on-surface-variant">
                  {program.figure.label}
                </span>
              </p>
            )}
          </div>

          <RevealOnScroll className="lg:col-span-5">
            <PaperCard tone={program.tone} tilt="slight" tape>
              <h3 className="text-2xl font-medium leading-tight tracking-tight">
                {program.slug === "porridge-nutrition"
                  ? "What the program includes"
                  : "Participants receive"}
              </h3>
              <ul className="mt-6 space-y-4">
                {program.offers.map((offer) => (
                  <li key={offer.text} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-full text-[20px]",
                        program.tone === "forest" ? "bg-white/15" : "bg-white/70",
                        program.tone === "paper" && "bg-surface-container",
                      )}
                    >
                      <span className="material-symbols-outlined">{offer.icon}</span>
                    </span>
                    <span className="pt-1.5 leading-snug">{offer.text}</span>
                  </li>
                ))}
              </ul>
            </PaperCard>
          </RevealOnScroll>
        </div>
      </section>

      <ProgramSpecial program={program} />

      {/* Photos */}
      {program.slug !== "community-education" && (
        <section aria-labelledby="program-photos" className="bg-background py-24 lg:py-32">
          <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
            <Kicker>Moments from YAD</Kicker>
            <h2 id="program-photos" className="sr-only">
              Photos
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
              {(program.slug === "porridge-nutrition"
                ? NUTRITION_PHOTOS.slice(2, 5)
                : (photos?.gallery ?? program.gallery)
              ).map((photo, i) => (
                <RevealOnScroll key={i} delay={i * 0.1} className={cn(i === 1 && "md:mt-16")}>
                  <PhotoPrint
                    src={photo.src}
                    alt={photo.alt}
                    caption={photo.caption}
                    ratio="aspect-[4/3]"
                    sizes="(min-width: 768px) 45vw, 100vw"
                    tilt={i % 2 === 0 ? "left" : "right"}
                  />
                </RevealOnScroll>
              ))}
            </div>
            {photos && (
              <div className="mt-12">
                <PhotoAlbum
                  id={`${program.slug}-album`}
                  title={`More moments from ${program.short}`}
                  photos={photos.album}
                />
              </div>
            )}
            {program.slug === "porridge-nutrition" && (
              <div className="mt-12">
                <PhotoAlbum
                  id="nutrition-album"
                  title="More moments from the nutrition program"
                  photos={NUTRITION_PHOTOS.slice(5)}
                />
              </div>
            )}
          </div>
        </section>
      )}

      <ServiceLearning />

      <div className="bg-background pt-24 lg:pt-32">
        <ProgramsGetInvolved />
      </div>

      {/* Next program */}
      <nav aria-label="Next program" className="bg-background px-4 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <PaperCard tone={next.tone} href={next.href} number={next.number || undefined}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">
              Next program
            </span>
            <span className="mt-3 flex items-center justify-between gap-6">
              <span className="text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                {next.title}
              </span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-3xl transition-[translate] motion-safe:group-hover:translate-x-1"
              >
                arrow_forward
              </span>
            </span>
          </PaperCard>
        </div>
      </nav>
    </main>
  );
}
