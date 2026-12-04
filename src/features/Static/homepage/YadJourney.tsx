import Link from "next/link";
import type { ReactNode } from "react";
import { Bicycle, Student } from "@/shared/components/illustrations/StudentFigures";
import { cn } from "@/shared/lib/utils";

/*
 * The resident's journey as four drawn scenes, in the style of the vision landscape and the home
 * hero: from a rural province, to a home at YAD, to university in Phnom Penh, and back to the
 * community as a teaching assistant. Facts follow the brochure (docs/documents/CORE.md): DYTP as
 * "a transformative bridge for rural students pursuing higher education in Phnom Penh", and the
 * service-learning model in which residents serve as teaching assistants in poor communities.
 *
 * Every scene shares one ground line and path height at its edges, so on wide screens the four
 * sit side by side as one continuous landscape. On narrow screens each stands on its own.
 */

/** Ground, hills and the dotted path, identical at both edges of every scene. */
function Ground({ children }: { children?: ReactNode }) {
  return (
    <>
      <path d="M0 176 C 90 160, 270 160, 360 176 V220 H0 Z" className="fill-primary-fixed" />
      {children}
      <path d="M0 198 C 120 190, 240 190, 360 198 V220 H0 Z" className="fill-primary-container" />
      <path
        d="M0 207 C 120 201, 240 201, 360 207"
        fill="none"
        className="stroke-cream"
        strokeWidth="4"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
    </>
  );
}

function Palm({
  x,
  base,
  height,
  scale = 1,
}: {
  x: number;
  base: number;
  height: number;
  scale?: number;
}) {
  const top = base - height;
  return (
    <g className="stroke-primary" strokeLinecap="round" fill="none">
      <path
        d={`M${x} ${base} Q ${x + 1} ${base - height / 2}, ${x + 4} ${top}`}
        strokeWidth={3.5 * scale}
      />
      <path
        d={
          [-1, 1]
            .flatMap((side) => [
              `M${x + 4} ${top} q ${side * 12 * scale} ${-8 * scale} ${side * 26 * scale} ${4 * scale}`,
              `M${x + 4} ${top} q ${side * 6 * scale} ${-16 * scale} ${side * 22 * scale} ${-14 * scale}`,
            ])
            .join(" ") +
          ` M${x + 4} ${top} q ${2 * scale} ${-12 * scale} ${-4 * scale} ${-22 * scale}`
        }
        strokeWidth={3 * scale}
      />
    </g>
  );
}

/** Draws a student facing left, towards the children. */
function FacingLeft({ x, children }: { x: number; children: ReactNode }) {
  return <g transform={`matrix(-1 0 0 1 ${2 * x} 0)`}>{children}</g>;
}

function ProvinceScene() {
  return (
    <>
      <Ground>
        {/* Paddy lines on the far hill */}
        <g className="fill-none stroke-primary-container/50" strokeWidth="2" strokeLinecap="round">
          <path d="M20 186 C 110 174, 250 174, 340 186" />
          <path d="M40 194 C 130 184, 230 184, 320 194" />
        </g>
      </Ground>
      {/* Stilt house */}
      <g>
        <g className="stroke-primary" strokeWidth="4" strokeLinecap="round">
          <path d="M66 174 V140 M86 172 V140 M106 172 V140 M126 174 V140" />
        </g>
        <rect x="58" y="108" width="76" height="36" rx="2" className="fill-cream" />
        <rect x="88" y="116" width="16" height="28" rx="1" className="fill-primary/80" />
        <path d="M42 112 L96 76 L150 112 Z" className="fill-coral" />
      </g>
      <Palm x={176} base={178} height={86} />
      <Palm x={206} base={176} height={60} scale={0.8} />
      <Student
        x={290}
        y={204}
        scale={1.35}
        look="girl"
        skin={2}
        bag="fill-secondary-fixed"
        stride={1}
        arm="forward"
      />
    </>
  );
}

function YadScene() {
  return (
    <>
      <Ground />
      {/* The YAD house */}
      <g>
        <rect x="150" y="62" width="120" height="132" className="fill-tertiary-container" />
        <rect x="150" y="62" width="9" height="132" className="fill-tertiary-fixed" />
        <rect x="261" y="62" width="9" height="132" className="fill-tertiary-fixed" />
        <g className="fill-surface-container-lowest">
          <rect x="144" y="58" width="132" height="7" rx="2" />
          <rect x="146" y="118" width="128" height="6" rx="2" />
        </g>
        {/* Washing line with uniforms */}
        <path
          d="M164 58 V30 M256 58 V30"
          className="stroke-primary"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M164 34 Q 210 50 256 34"
          className="fill-none stroke-on-surface/50"
          strokeWidth="1.2"
        />
        <path
          d="M184 40 l 6 -1 l 6 1 l 5 5 l -3 3 l -2 -2 v 11 h -12 v -11 l -2 2 l -3 -3 Z"
          className="fill-surface-container-lowest stroke-primary/35"
          strokeWidth="0.6"
        />
        <path
          d="M214 42 h 12 l 1 20 h -5 l -1 -14 l -1 14 h -5 Z"
          className="fill-on-tertiary-container"
        />
        <path d="M236 40 h 10 l 4 15 q -9 3 -18 0 Z" className="fill-on-tertiary-container" />
        {/* Upper window with shutters */}
        <rect x="170" y="78" width="12" height="34" rx="1" className="fill-secondary-fixed" />
        <rect x="238" y="78" width="12" height="34" rx="1" className="fill-secondary-fixed" />
        <path
          d="M186 112 V86 Q 210 72 234 86 V112 Z"
          className="fill-primary/80 stroke-surface-container-lowest"
          strokeWidth="3"
        />
        {/* Sign and open shopfront */}
        <rect x="160" y="130" width="100" height="16" rx="2" className="fill-primary" />
        <text
          x="210"
          y="142.5"
          textAnchor="middle"
          className="fill-cream text-[11px] font-extrabold tracking-[0.3em]"
        >
          YAD
        </text>
        <rect x="166" y="150" width="88" height="44" className="fill-primary/80" />
        <rect x="164" y="148" width="92" height="5" className="fill-surface-container-high" />
      </g>
      <Bicycle x={52} y={206} scale={1.3} load="fill-secondary-fixed" />
      <Student
        x={70}
        y={206}
        scale={1.35}
        look="boy"
        skin={1}
        bag="fill-coral"
        stride={1}
        arm="push"
      />
    </>
  );
}

function UniversityScene() {
  return (
    <>
      {/* Morning sun behind the university */}
      <circle cx="180" cy="104" r="78" className="fill-secondary-fixed/30" />
      <circle cx="180" cy="104" r="58" className="fill-secondary-fixed" />
      <Ground />
      <g>
        <path d="M96 92 L180 56 L264 92 Z" className="fill-surface-container-lowest" />
        <path d="M152 86 L180 74 L208 86 Z" className="fill-tertiary-fixed" />
        <rect x="100" y="92" width="160" height="10" className="fill-surface-container-lowest" />
        <rect x="100" y="102" width="160" height="4" className="fill-primary/15" />
        <g className="fill-surface-container-lowest">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={110 + i * 26} y="108" width="12" height="62" rx="1" />
          ))}
        </g>
        <rect x="104" y="106" width="152" height="64" className="fill-surface-container" />
        <g className="fill-primary/25">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={126 + i * 26} y="120" width="6" height="40" rx="3" />
          ))}
        </g>
        <rect
          x="94"
          y="170"
          width="172"
          height="7"
          rx="1"
          className="fill-surface-container-lowest"
        />
        <rect
          x="86"
          y="177"
          width="188"
          height="7"
          rx="1"
          className="fill-surface-container-high"
        />
        {/* Flag */}
        <path d="M180 56 V30" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M181 31 h 18 l -5 6 l 5 6 h -18 Z" className="fill-coral" />
      </g>
      <Student
        x={62}
        y={204}
        scale={1.3}
        look="boy"
        skin={0}
        bag="fill-tertiary"
        stride={-1}
        arm="books"
      />
      <Student
        x={300}
        y={205}
        scale={1.35}
        look="girl"
        skin={1}
        bag="fill-coral"
        stride={1}
        arm="books"
      />
    </>
  );
}

function CommunityScene() {
  return (
    <>
      <Ground />
      {/* Houses with tin roofs */}
      <g>
        <rect x="18" y="128" width="58" height="50" className="fill-tertiary-fixed" />
        <path d="M10 132 L48 108 L84 132 Z" className="fill-surface-container-highest" />
        <rect x="40" y="148" width="14" height="30" className="fill-primary/70" />
        <rect x="80" y="140" width="46" height="38" className="fill-secondary-container" />
        <path d="M74 144 L103 128 L132 144 Z" className="fill-surface-container-highest" />
        <rect x="94" y="152" width="14" height="12" className="fill-primary/60" />
      </g>
      {/* Whiteboard on an easel */}
      <g>
        <path
          d="M276 196 L290 120 L304 196 M290 120 V196"
          className="stroke-primary"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <rect
          x="256"
          y="110"
          width="68"
          height="46"
          rx="2"
          className="fill-surface-container-lowest stroke-primary/30"
          strokeWidth="1.5"
        />
        <g className="stroke-tertiary" strokeWidth="2" strokeLinecap="round">
          <path d="M264 120 h 24 M264 128 h 40" />
        </g>
        <text x="264" y="148" className="fill-coral text-[13px] font-extrabold">
          ABC
        </text>
      </g>
      {/* Children listening, the resident teaching */}
      <Student x={150} y={203} scale={0.82} look="girl" skin={1} stride={1} arm="forward" />
      <Student x={176} y={204} scale={0.74} look="boy" skin={2} stride={-1} arm="forward" />
      <Student x={200} y={204} scale={0.86} look="girl" skin={0} stride={1} arm="books" />
      <FacingLeft x={244}>
        <Student
          x={244}
          y={206}
          scale={1.35}
          look="girl"
          skin={2}
          bag="fill-secondary-fixed"
          stride={1}
          arm="forward"
        />
      </FacingLeft>
    </>
  );
}

const STOPS = [
  {
    title: "From the provinces",
    text: "Talented young people from rural provinces with limited financial means, especially young women, who want to study in Phnom Penh.",
    scene: ProvinceScene,
  },
  {
    title: "A home at YAD",
    text: "Safe, affordable housing with internet, a computer lab and a library, plus English, leadership and life skills training.",
    scene: YadScene,
    link: { href: "/programs/dytp", label: "Dormitory program" },
  },
  {
    title: "University in Phnom Penh",
    text: "Residents pursue higher education in the city as first-generation university students.",
    scene: UniversityScene,
  },
  {
    title: "Giving back",
    text: "Residents serve as teaching assistants in poor local communities, where children learn English and computer skills.",
    scene: CommunityScene,
    link: { href: "/programs/community-education", label: "Community education" },
  },
] as const;

export function YadJourney() {
  return (
    <div className="mt-20 lg:mt-28">
      <h3 className="max-w-3xl text-balance text-3xl tracking-tight text-on-surface md:text-4xl">
        From a province to university, and back to the community
      </h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-surface-variant md:text-lg">
        Our Dormitory and Youth Training Program is a bridge for rural students pursuing higher
        education in Phnom Penh, and its residents give back by teaching in poor communities.
      </p>

      <ol className="mt-12 grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-0">
        {STOPS.map((stop, i) => {
          const Scene = stop.scene;
          return (
            <li key={stop.title} className="flex flex-col">
              <div
                className={cn(
                  "overflow-hidden rounded-md bg-secondary-container lg:rounded-none",
                  i === 0 && "lg:rounded-l-md",
                  i === STOPS.length - 1 && "lg:rounded-r-md",
                )}
              >
                <svg aria-hidden="true" viewBox="0 0 360 220" className="block h-auto w-full">
                  <Scene />
                </svg>
              </div>
              <div className="relative px-1 lg:pr-8">
                <span
                  aria-hidden="true"
                  className="-mt-5 flex size-10 items-center justify-center rounded-full border-4 border-background bg-primary text-sm font-bold tabular-nums text-on-primary"
                >
                  {i + 1}
                </span>
                <h4 className="mt-3 font-[family-name:var(--font-playfair-display)] text-2xl italic text-on-surface">
                  {stop.title}
                </h4>
                <p className="mt-2 text-base leading-relaxed text-on-surface-variant">
                  {stop.text}
                </p>
                {"link" in stop && (
                  <Link
                    href={stop.link.href}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {stop.link.label}
                    <span aria-hidden="true" className="material-symbols-outlined text-lg">
                      arrow_forward
                    </span>
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
