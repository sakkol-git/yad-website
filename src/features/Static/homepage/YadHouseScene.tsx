import { getImageProps, type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { Bicycle, Student } from "@/shared/components/illustrations/StudentFigures";
import { HERO_WINDOWS } from "@/shared/constants/homepage";
import { cn } from "@/shared/lib/utils";

/*
 * The home hero's drawing: the YAD house on a Phnom Penh street at sunrise, its three floors
 * opening onto real photographs. Top to bottom: the residents' home, their training, and the
 * community children they teach. A student arrives from the village path with a bicycle; a
 * resident heads out with books to teach. This is the brochure's "bridge for rural students
 * pursuing higher education in Phnom Penh", drawn.
 *
 * The viewBox is 720 × 640. The house is centred, so narrow screens can crop the village and the
 * far skyline from the sides (preserveAspectRatio slice) and keep the house large.
 *
 * Load sequence, only when motion is welcome: the sun rises, the windows light up from the
 * ground floor upward, and the path draws itself. Nothing loops.
 */

const SKYLINE = [
  // [x, width, height] from a base of 600
  [540, 26, 150],
  [568, 18, 214],
  [588, 34, 126],
  [624, 22, 176],
  [648, 30, 108],
  [680, 24, 146],
] as const;

/** The village path, ending at the shopfront. */
const PATH = "M60 582 C 90 596, 120 612, 170 626 S 236 640, 262 646";

/** Window openings in the facade, in viewBox units. */
const WINDOWS = {
  home: { x: 266, y: 206, w: 188, h: 112, arch: 26 },
  learn: { x: 266, y: 360, w: 188, h: 104, arch: 26 },
  giveBack: { x: 228, y: 520, w: 264, h: 120, arch: 0 },
} as const;

type WindowKey = keyof typeof WINDOWS;

const delay = (seconds: number) => ({ "--enter-delay": `${seconds}s` }) as CSSProperties;

/** Window outline: a shallow arch on top for the upper floors, square for the shopfront. */
function windowPath(key: WindowKey) {
  const { x, y, w, h, arch } = WINDOWS[key];
  if (!arch) return `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
  return `M${x} ${y + h} V${y + arch} Q${x + w / 2} ${y - arch} ${x + w} ${y + arch} V${y + h} Z`;
}

function photoHref(src: StaticImageData) {
  return getImageProps({ src, alt: "", width: 420 }).props.src;
}

function WindowPhoto({ name, order }: { name: WindowKey; order: number }) {
  const { x, y, w, h } = WINDOWS[name];
  return (
    <g clipPath={`url(#yad-house-${name})`}>
      {/* Lights off until the photo arrives */}
      <rect x={x} y={y - 30} width={w} height={h + 30} className="fill-primary" />
      <image
        href={photoHref(HERO_WINDOWS[name].src)}
        x={x}
        y={y - 30}
        width={w}
        height={h + 30}
        preserveAspectRatio="xMidYMid slice"
        className="hero-window-in"
        style={delay(0.5 + order * 0.35)}
      />
    </g>
  );
}

/** Louvred shutters folded open either side of a window. */
function Shutters({ name }: { name: WindowKey }) {
  const { x, y, w, h, arch } = WINDOWS[name];
  const top = y + arch * 0.4;
  const height = y + h - top;
  return (
    <g>
      {[x - 32, x + w + 6].map((sx) => (
        <g key={sx}>
          <rect x={sx} y={top} width="26" height={height} rx="2" className="fill-secondary-fixed" />
          <g className="stroke-secondary-fixed-dim" strokeWidth="2" strokeLinecap="round">
            {Array.from({ length: Math.floor(height / 10) - 1 }, (_, i) => (
              <path key={i} d={`M${sx + 5} ${top + 10 + i * 10} H${sx + 21}`} />
            ))}
          </g>
        </g>
      ))}
    </g>
  );
}

/** A floor's label, hung over the edge of the house beside its window. */
function Tag({ x, y, side, label }: { x: number; y: number; side: "left" | "right"; label: string }) {
  const width = Math.round(label.length * 8.6 + 30);
  const left = side === "right" ? x : x - width;
  return (
    <g>
      <rect x={left} y={y} width={width} height="34" rx="17" className="fill-primary" />
      <text
        x={left + width / 2}
        y={y + 23}
        textAnchor="middle"
        className="fill-cream font-[family-name:var(--font-playfair-display)] text-[19px] italic"
      >
        {label}
      </text>
    </g>
  );
}

/** A potted plant on the balcony. */
function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x} ${y - 14} q -14 -10 -10 -26 q 8 8 10 20 q 2 -20 12 -28 q 4 16 -6 28 q 12 -8 18 -2 q -8 10 -24 8 Z`}
        className="fill-primary-container"
      />
      <path d={`M${x - 9} ${y - 16} H${x + 11} L${x + 8} ${y} H${x - 6} Z`} className="fill-coral" />
    </g>
  );
}

export function YadHouseScene({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-labelledby="yad-house-title"
      viewBox="0 0 720 640"
      preserveAspectRatio="xMidYMax slice"
      className={cn("block w-full", className)}
    >
      <title id="yad-house-title">
        A drawing of the YAD house in Phnom Penh at sunrise. Its windows show our residents
        together at home, in a training session, and teaching community children. A student
        arrives with a bicycle from the village path, and a resident leaves with books to teach.
      </title>

      <defs>
        {(Object.keys(WINDOWS) as WindowKey[]).map((name) => (
          <clipPath key={name} id={`yad-house-${name}`}>
            <path d={windowPath(name)} />
          </clipPath>
        ))}
        <pattern id="yad-house-krama" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" className="fill-surface-container-lowest" />
          <rect width="6" height="12" className="fill-coral/45" />
          <rect width="12" height="6" className="fill-coral/45" />
        </pattern>
        <mask id="yad-house-path-reveal" maskUnits="userSpaceOnUse">
          <path
            className="hero-scribble"
            pathLength={1}
            d={PATH}
            fill="none"
            stroke="white"
            strokeWidth="16"
          />
        </mask>
      </defs>

      {/* The rising sun behind the roof */}
      <g className="hero-sun-rise">
        <circle
          cx="520"
          cy="200"
          r="236"
          className="fill-none stroke-secondary-fixed/45"
          strokeWidth="2.5"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
        <circle cx="520" cy="200" r="182" className="fill-secondary-fixed/25" />
        <circle cx="520" cy="200" r="136" className="fill-secondary-fixed" />
      </g>

      {/* Birds */}
      <g
        className="fill-none stroke-primary/60"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M612 84 q 9 -9 18 0 q 9 -9 18 0" />
        <path d="M650 124 q 7 -7 14 0 q 7 -7 14 0" />
        <path d="M128 150 q 7 -7 14 0 q 7 -7 14 0" />
      </g>

      {/* City skyline */}
      <g className="fill-primary-fixed-dim">
        {SKYLINE.map(([x, w, h]) => (
          <rect key={x} x={x} y={600 - h} width={w} height={h} rx="2" />
        ))}
        <path
          d="M577 386 V360"
          className="stroke-primary-fixed-dim"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Far ridge with the village on it, and nearer hills, both meeting the ground at the edges */}
      <path
        d="M0 640 C 8 600, 30 572, 90 562 S 250 570, 360 574 S 600 562, 676 574 S 716 614, 720 640 Z"
        className="fill-primary-fixed"
      />
      <g>
        <g className="stroke-primary" strokeWidth="3.5" strokeLinecap="round">
          <path d="M40 580 V564 M52 578 V564 M64 578 V564 M76 580 V564" />
        </g>
        <rect x="36" y="544" width="44" height="22" rx="2" className="fill-cream" />
        <rect x="52" y="550" width="11" height="16" rx="1" className="fill-primary/80" />
        <path d="M26 548 L58 526 L90 548 Z" className="fill-coral" />
      </g>
      <g className="stroke-primary" strokeLinecap="round" fill="none">
        <path d="M108 576 Q 109 548, 112 520" strokeWidth="3" />
        <path
          d="M112 520 q -12 -8 -24 4 M112 520 q -8 -14 -22 -12 M112 520 q 2 -14 -6 -22 M112 520 q 10 -12 22 -8 M112 520 q 14 -4 22 8"
          strokeWidth="2.6"
        />
      </g>
      <path
        d="M0 640 C 12 618, 60 602, 150 600 S 300 612, 360 612 S 560 598, 650 602 S 714 626, 720 640 Z"
        className="fill-primary-container"
      />

      {/* The house: facade, pilasters and ledges */}
      <rect x="200" y="132" width="320" height="508" className="fill-tertiary-container" />
      <rect x="200" y="132" width="18" height="508" className="fill-tertiary-fixed" />
      <rect x="502" y="132" width="18" height="508" className="fill-tertiary-fixed" />
      <g className="fill-surface-container-lowest">
        <rect x="190" y="126" width="340" height="12" rx="2" />
        <rect x="192" y="332" width="336" height="9" rx="2" />
        <rect x="192" y="476" width="336" height="9" rx="2" />
      </g>
      <g className="fill-tertiary-fixed-dim/50">
        <rect x="200" y="138" width="320" height="5" />
        <rect x="200" y="341" width="320" height="5" />
        <rect x="200" y="485" width="320" height="5" />
      </g>

      {/* Krama-check band along the parapet */}
      <rect x="236" y="154" width="248" height="16" rx="2" fill="url(#yad-house-krama)" />

      {/* Washing line on the roof: student uniforms drying */}
      <g className="stroke-primary" strokeWidth="3" strokeLinecap="round">
        <path d="M232 126 V70 M488 126 V70" />
      </g>
      <path
        d="M232 76 Q 360 112 488 76"
        className="fill-none stroke-on-surface/50"
        strokeWidth="1.4"
      />
      <g className="stroke-primary/35" strokeWidth="0.8">
        {/* Shirts */}
        <path
          d="M270 83 l 10 -2 l 10 2 l 9 8 l -5 6 l -4 -3 v 20 h -20 v -20 l -4 3 l -5 -6 Z"
          className="fill-surface-container-lowest"
        />
        <path
          d="M388 88 l 10 -2 l 10 2 l 9 8 l -5 6 l -4 -3 v 20 h -20 v -20 l -4 3 l -5 -6 Z"
          className="fill-surface-container-lowest"
        />
      </g>
      <g className="fill-on-tertiary-container">
        {/* Trousers and a skirt */}
        <path d="M318 88 h 20 l 1 34 h -8 l -2 -24 l -2 24 h -8 Z" />
        <path d="M434 84 h 18 l 6 26 q -15 4 -30 0 Z" />
      </g>
      {/* A krama scarf */}
      <rect x="352" y="90" width="18" height="30" fill="url(#yad-house-krama)" />

      {/* Top floor: home */}
      <Shutters name="home" />
      <WindowPhoto name="home" order={2} />
      <path
        d={windowPath("home")}
        className="fill-none stroke-surface-container-lowest"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Balcony */}
      <g className="fill-surface-container-lowest">
        <rect x="244" y="292" width="232" height="6" rx="2" />
        <rect x="236" y="322" width="248" height="10" rx="2" />
      </g>
      <g className="stroke-surface-container-lowest" strokeWidth="3">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${252 + i * 14.4} 298 V322`} />
        ))}
      </g>
      <Plant x={252} y={292} />
      <Plant x={466} y={292} />

      {/* First floor: learn, under a striped awning */}
      <Shutters name="learn" />
      <WindowPhoto name="learn" order={1} />
      <path
        d={windowPath("learn")}
        className="fill-none stroke-surface-container-lowest"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <g>
        <path d="M248 356 L262 340 H458 L472 356 Z" className="fill-coral" />
        <g className="fill-cream">
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${276 + i * 28} 340 h 12 l 2 16 h -16 Z`} />
          ))}
        </g>
        <path
          d={`M248 356 ${"q 14.5 10 29 0 ".repeat(8).trim()}`}
          className="fill-coral"
        />
      </g>

      {/* Ground floor: the open shopfront where community children learn */}
      <rect x="216" y="490" width="288" height="26" rx="3" className="fill-primary" />
      <text
        x="360"
        y="510"
        textAnchor="middle"
        className="fill-cream text-[18px] font-extrabold tracking-[0.3em]"
      >
        YAD
      </text>
      <WindowPhoto name="giveBack" order={0} />
      <g className="fill-surface-container-high">
        <rect x="224" y="516" width="272" height="8" rx="1" />
      </g>

      {/* The path from the village to the door */}
      <path
        d={PATH}
        fill="none"
        className="stroke-cream"
        strokeWidth="5"
        strokeDasharray="2 14"
        strokeLinecap="round"
        mask="url(#yad-house-path-reveal)"
      />

      {/* Arriving: a student pushing a loaded bicycle, a classmate ahead */}
      <Bicycle x={98} y={634} scale={1.75} load="fill-secondary-fixed" />
      <Student
        x={122}
        y={634}
        scale={1.8}
        look="boy"
        skin={1}
        bag="fill-coral"
        stride={1}
        arm="push"
      />
      <Student
        x={180}
        y={639}
        scale={1.82}
        look="girl"
        skin={2}
        bag="fill-tertiary"
        stride={-1}
        arm="forward"
      />

      {/* Leaving to teach: a resident with books, past a palm */}
      <g className="stroke-primary" strokeLinecap="round" fill="none">
        <path d="M664 640 Q 666 588, 672 548" strokeWidth="4.5" />
        <path
          d="M672 548 q -18 -10 -34 6 M672 548 q -12 -20 -32 -16 M672 548 q 2 -20 -8 -32 M672 548 q 14 -18 32 -12 M672 548 q 20 -6 30 12 M672 548 q 8 2 14 18"
          strokeWidth="4"
        />
      </g>
      <Student
        x={618}
        y={639}
        scale={1.82}
        look="girl"
        skin={0}
        bag="fill-secondary-fixed"
        stride={1}
        arm="books"
      />

      {/* Floor labels */}
      <Tag x={500} y={238} side="right" label={HERO_WINDOWS.home.label} />
      <Tag x={222} y={392} side="left" label={HERO_WINDOWS.learn.label} />
      <Tag x={500} y={536} side="right" label={HERO_WINDOWS.giveBack.label} />
    </svg>
  );
}
