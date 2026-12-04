import Link from "next/link";
import type { ReactNode } from "react";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Kicker, Mark, Statement, PhotoPrint } from "@/shared/components/editorial";
import { REMAINING_PROGRAM_PHOTOS } from "@/shared/constants/program-photo-stories";
import { COMMUNITY_ALBUMS, NUTRITION_PHOTOS } from "@/shared/constants/program-photo-pilot";
import { PhotoAlbum } from "./PhotoAlbum";
import type { Program, ProgramItem } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";

/** The section that is different on each program page. */
export function ProgramSpecial({ program }: { program: Program }) {
  switch (program.slug) {
    case "dytp":
      return <LeadershipTree />;
    case "digital-literacy":
      return <DigitalBridge />;
    case "community-education":
      return (
        <ActivityWall
          kicker="Each of our community centers offers"
          heading={
            <>
              Learning, play and <Mark accent>care.</Mark>
            </>
          }
          items={program.offers}
          albums={COMMUNITY_ALBUMS}
          footer={
            <p className="mt-12">
              <Link
                href="/community-centers"
                className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline underline-offset-4"
              >
                Visit our community centers
                <span aria-hidden="true" className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>
            </p>
          }
        />
      );
    case "porridge-nutrition":
      return <NutritionSteps />;
  }
}

export function SpecialSection({
  id,
  kicker,
  heading,
  intro,
  tone = "background",
  children,
}: {
  id: string;
  kicker: string;
  heading: ReactNode;
  intro?: string;
  tone?: "background" | "surface";
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "relative overflow-hidden py-24 lg:py-32",
        tone === "surface" ? "bg-surface" : "bg-background",
      )}
    >
      <div className="container relative mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Kicker>{kicker}</Kicker>
          <Statement id={id}>{heading}</Statement>
          {intro && <p className="mt-6 text-lg leading-relaxed text-on-surface-variant">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- DYTP */

const LEADERSHIP_TRAINING = [
  "Time management",
  "Communication",
  "Networking and business planning",
  "Resume",
  "Interview techniques",
  "Interactive teaching methodology",
];

const DYTP_ROOTS = [
  "Leadership development workshops",
  "University education",
  "English language proficiency",
  "Work experience",
  "Guest speaker sessions",
  "Soft/life skills training",
];

/**
 * DYTP as a growing tree: what the program includes are the roots, the leadership training
 * topics are the leaves, and confident, capable leaders are the crown.
 */
function LeadershipTree() {
  return (
    <SpecialSection
      id="leadership-tree"
      kicker="Growing leaders"
      heading={
        <>
          Cultivating confident, <Mark accent>capable leaders.</Mark>
        </>
      }
      intro="DYTP includes leadership development workshops, university education, English language proficiency, leadership training, work experience and guest speaker sessions."
      tone="surface"
    >
      <div className="relative mx-auto mt-16 max-w-4xl">
        {/* Crown */}
        <div className="relative z-10 mx-auto flex w-fit flex-col items-center">
          <span
            aria-hidden="true"
            className="flex size-20 items-center justify-center rounded-full bg-primary text-4xl text-on-primary shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)]"
          >
            <span className="material-symbols-outlined icon-fill text-[44px]!">emoji_events</span>
          </span>
          <p className="mt-3 text-center font-[family-name:var(--font-playfair-display)] text-2xl italic text-primary">
            Confident, capable leaders
          </p>
        </div>

        {/* Trunk with leaves */}
        <div className="relative mt-8">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-2 rounded-full bg-secondary-text md:left-1/2 md:-translate-x-1/2"
          />
          <h3 className="sr-only">Leadership training</h3>
          <StaggerGroup className="relative grid gap-4 pl-14 md:grid-cols-2 md:gap-x-24 md:gap-y-6 md:pl-0">
            {LEADERSHIP_TRAINING.map((topic, i) => (
              <div
                key={topic}
                className={cn(
                  "relative flex items-center gap-3 rounded-md bg-primary-fixed/50 px-5 py-4 text-on-surface shadow-[0_10px_30px_-12px_rgb(17_20_19/0.35)]",
                  i % 2 === 0 ? "md:mr-4 md:justify-end md:text-right" : "md:ml-4 md:mt-10",
                )}
              >
                {/* Branch to the trunk */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1/2 h-1 w-9 -translate-y-1/2 rounded-full bg-secondary-text -left-9",
                    i % 2 === 0 ? "md:-right-16 md:left-auto md:w-16" : "md:-left-16 md:w-16",
                  )}
                />
                <span aria-hidden="true" className="material-symbols-outlined text-primary">
                  eco
                </span>
                <span className="font-semibold">{topic}</span>
              </div>
            ))}
          </StaggerGroup>
        </div>

        {/* Roots */}
        <div className="relative mt-10 rounded-md border-t-4 border-secondary-text bg-background p-6 md:p-8">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-on-surface-variant">
            Rooted in
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {DYTP_ROOTS.map((root) => (
              <li
                key={root}
                className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-on-surface shadow-sm"
              >
                {root}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-16 grid items-start gap-10 md:grid-cols-2">
        {REMAINING_PROGRAM_PHOTOS.dytp.activities.map((photo, index) => (
          <PhotoPrint
            key={photo.src.src}
            {...photo}
            ratio="aspect-[4/3]"
            sizes="(min-width: 768px) 45vw, 90vw"
            tilt={index === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </SpecialSection>
  );
}

/* ---------------------------------------------------------------- Digital */

const BRIDGE_PILLARS = [
  { icon: "devices", title: "Technology", text: "Digital tools like computer labs." },
  { icon: "groups", title: "Community engagement", text: "Leadership and soft/life skills." },
  { icon: "handshake", title: "Personal guidance", text: "Mentorship." },
] as const;

/** Digital Innovation as a bridge between rural and urban students, held up by three pillars. */
function DigitalBridge() {
  return (
    <SpecialSection
      id="digital-bridge"
      kicker="Equal opportunities"
      heading={
        <>
          Bridging the gap between <Mark variant="circle">urban and rural</Mark> students.
        </>
      }
      intro="The initiative promotes equal opportunities in education by combining technology, community engagement and personal guidance."
      tone="surface"
    >
      <div className="relative mt-16">
        {/* The bridge (wide screens) */}
        <div className="hidden items-end gap-4 lg:flex">
          <BridgeBank label="Rural students" icon="park" />
          <svg
            aria-hidden="true"
            viewBox="0 0 800 140"
            className="h-36 flex-1 text-primary"
            preserveAspectRatio="none"
          >
            <path
              d="M0 130 Q 400 -40 800 130"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 130 H 800"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              vectorEffect="non-scaling-stroke"
            />
            {[160, 280, 400, 520, 640].map((x) => (
              <line
                key={x}
                x1={x}
                x2={x}
                y1={130}
                y2={x === 400 ? 45 : x === 280 || x === 520 ? 58 : 92}
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="2 6"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <BridgeBank label="Urban students" icon="apartment" />
        </div>

        <StaggerGroup className="mt-6 grid gap-4 md:grid-cols-3 lg:mx-auto lg:max-w-4xl">
          {BRIDGE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="relative rounded-md bg-secondary-container p-6 text-on-secondary-container shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] lg:before:absolute lg:before:-top-6 lg:before:left-1/2 lg:before:h-6 lg:before:w-3 lg:before:-translate-x-1/2 lg:before:rounded-t-sm lg:before:bg-primary"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[44px]!">
                {pillar.icon}
              </span>
              <h3 className="mt-3 text-xl font-medium leading-tight tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </StaggerGroup>
      </div>
      <div className="mt-16 grid items-start gap-10 md:grid-cols-2">
        {REMAINING_PROGRAM_PHOTOS["digital-literacy"].activities.map((photo, index) => (
          <PhotoPrint
            key={photo.src.src}
            {...photo}
            ratio="aspect-[4/3]"
            sizes="(min-width: 768px) 45vw, 90vw"
            tilt={index === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </SpecialSection>
  );
}

function BridgeBank({ label, icon }: { label: string; icon: string }) {
  return (
    <div className="flex w-44 shrink-0 flex-col items-center gap-2 rounded-md bg-background p-5 text-center shadow-sm">
      <span aria-hidden="true" className="material-symbols-outlined text-[44px]! text-primary">
        {icon}
      </span>
      <span className="font-semibold text-on-surface">{label}</span>
    </div>
  );
}

/* ---------------------------------------------------------------- Community */

/** Each note's paper colour, and the colour of the circle that holds its icon. */
const WALL_TONES = [
  { card: "bg-tertiary-container text-on-tertiary-container", badge: "bg-white/70" },
  { card: "bg-secondary-container text-on-secondary-container", badge: "bg-white/70" },
  { card: "bg-primary text-on-primary", badge: "bg-white/15" },
  {
    card: "border border-outline-variant/50 bg-surface text-on-surface",
    badge: "bg-surface-container text-primary",
  },
];
const WALL_TILTS = ["md:-rotate-2", "md:rotate-[1.5deg]", "md:-rotate-1", "md:rotate-[1.5deg]"];

/** A wall of pinned activity notes, one per activity. */
export function ActivityWall({
  kicker,
  heading,
  intro,
  items,
  footer,
  albums,
}: {
  kicker: string;
  heading: ReactNode;
  intro?: string;
  items: ProgramItem[];
  footer?: ReactNode;
  albums?: typeof COMMUNITY_ALBUMS;
}) {
  return (
    <SpecialSection id="activity-wall" kicker={kicker} heading={heading} intro={intro}>
      <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((offer, i) => {
          const tone = WALL_TONES[i % WALL_TONES.length];
          return (
            <div
              key={offer.text}
              className={cn(
                "relative flex min-h-56 flex-col items-center gap-5 rounded-md px-6 pb-7 pt-9 text-center shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)] transition-[rotate,translate] duration-300 motion-safe:md:hover:-translate-y-1 motion-safe:md:hover:rotate-0",
                tone.card,
                WALL_TILTS[i % WALL_TILTS.length],
              )}
            >
              <span
                aria-hidden="true"
                className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-coral shadow-sm"
              />
              {albums ? (
                <PhotoPrint
                  {...albums[i].photos[0]}
                  caption={undefined}
                  ratio="aspect-[4/3]"
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 85vw"
                  tilt="none"
                  tape={false}
                  className="w-full"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-24 shrink-0 items-center justify-center rounded-full",
                    tone.badge,
                  )}
                >
                  <span className="material-symbols-outlined text-[56px]!">{offer.icon}</span>
                </span>
              )}
              <span className="text-balance text-lg font-medium leading-snug">{offer.text}</span>
              {albums && (
                <a
                  href={`#community-album-${albums[i].id}`}
                  className="mt-auto inline-flex min-h-11 items-center rounded-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                >
                  View photos
                </a>
              )}
            </div>
          );
        })}
      </StaggerGroup>
      {albums && (
        <div className="mt-16 space-y-5">
          {albums.map((album) => (
            <PhotoAlbum
              key={album.id}
              id={`community-album-${album.id}`}
              title={album.title}
              photos={album.photos}
            />
          ))}
        </div>
      )}
      {footer}
    </SpecialSection>
  );
}

/* ---------------------------------------------------------------- Porridge */

const NUTRITION_STEPS = [
  {
    icon: "soup_kitchen",
    title: "Cook",
    text: "Our YAD team and partners cook enriched porridge with vegetables, chicken, pork and other ingredients. We also cook other food like fried noodles, curry and bread.",
  },
  {
    icon: "restaurant",
    title: "Share",
    text: "The enriched porridge is cooked once or twice monthly, for 80 to 150 community children each time.",
  },
  {
    icon: "auto_stories",
    title: "Learn",
    text: "We also teach hygiene, ethics and reading, so children understand the importance of healthy living.",
  },
  {
    icon: "cleaning_services",
    title: "Clean up",
    text: "We also lead children in a community cleanup to keep the environment and communities clean.",
  },
] as const;

/** The nutrition program's activities as a four-frame storyboard. */
function NutritionSteps() {
  return (
    <SpecialSection
      id="nutrition-steps"
      kicker="More than porridge"
      heading={
        <>
          Cook, share, learn and <Mark accent>clean up.</Mark>
        </>
      }
      tone="surface"
    >
      <div className="mt-14 grid items-start gap-10 md:grid-cols-2">
        {NUTRITION_PHOTOS.slice(0, 2).map((photo, index) => (
          <PhotoPrint
            key={photo.src.src}
            {...photo}
            ratio="aspect-[4/3]"
            sizes="(min-width: 768px) 45vw, 90vw"
            tilt={index === 0 ? "left" : "right"}
          />
        ))}
      </div>
      <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {NUTRITION_STEPS.map((step, i) => (
          <li
            key={step.title}
            className="relative flex flex-col rounded-md border border-outline-variant/40 bg-background p-6 shadow-[0_18px_40px_-20px_rgb(17_20_19/0.45)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-playfair-display)] text-5xl italic leading-none text-primary">
                {i + 1}
              </span>
              <span
                aria-hidden="true"
                className="flex size-14 items-center justify-center rounded-full bg-secondary-container text-3xl text-on-secondary-container"
              >
                <span className="material-symbols-outlined text-[32px]!">{step.icon}</span>
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-medium leading-tight tracking-tight">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-on-surface-variant">{step.text}</p>
          </li>
        ))}
      </ol>
    </SpecialSection>
  );
}
