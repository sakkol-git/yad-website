import { cn } from "@/shared/lib/utils";

/*
 * A Cambodian sunrise, drawn: a stilt house and sugar palms among rice paddies, a path leading to
 * a city skyline against the rising sun. The path draws itself once on load (not with reduced
 * motion). Decorative: the vision itself is the page's heading.
 *
 * The viewBox is wide and is cropped from both sides on narrow screens, so the house, the path
 * and the sun sit in the middle 650 units, which stay visible on a 320px phone.
 */

const SKYLINE = [
  // [x, width, height]
  [868, 22, 46],
  [892, 16, 70],
  [910, 26, 54],
  [938, 14, 96],
  [954, 30, 62],
  [986, 18, 82],
  [1006, 24, 44],
  [1032, 16, 58],
  [1050, 28, 36],
] as const;

const PALMS = [
  { x: 560, base: 266, top: 196, lean: 6, scale: 1 },
  { x: 604, base: 262, top: 212, lean: -4, scale: 0.8 },
  { x: 330, base: 300, top: 236, lean: 4, scale: 0.85 },
] as const;

function Palm({ x, base, top, lean, scale }: (typeof PALMS)[number]) {
  const cx = x + lean;
  const fronds = [-150, -120, -90, -60, -30, -170, -10];
  return (
    <g className="stroke-primary" strokeLinecap="round" fill="none">
      <path
        d={`M${x} ${base} Q ${x + lean * 0.2} ${(base + top) / 2}, ${cx} ${top}`}
        strokeWidth={4 * scale}
      />
      {fronds.map((angle) => {
        const r = 30 * scale;
        const rad = (angle * Math.PI) / 180;
        const ex = cx + Math.cos(rad) * r;
        const ey = top + Math.sin(rad) * r + 10 * scale;
        const mx = cx + Math.cos(rad) * r * 0.55;
        const my = top + Math.sin(rad) * r * 0.55 - 6 * scale;
        return (
          <path
            key={angle}
            d={`M${cx} ${top} Q ${mx} ${my}, ${ex} ${ey}`}
            strokeWidth={3.5 * scale}
          />
        );
      })}
    </g>
  );
}

export function VisionLandscape({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMax slice"
      className={cn("block w-full", className)}
    >
      <defs>
        <mask id="vision-path-reveal" maskUnits="userSpaceOnUse">
          <path
            className="hero-scribble"
            pathLength={1}
            d="M300 372 C 340 322, 420 300, 470 282 S 640 266, 760 254 S 900 240, 930 232"
            fill="none"
            stroke="white"
            strokeWidth="14"
          />
        </mask>
      </defs>

      {/* The rising sun and its haze */}
      <circle
        cx="930"
        cy="214"
        r="206"
        className="fill-none stroke-secondary-fixed/40"
        strokeWidth="2"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      <circle cx="930" cy="214" r="160" className="fill-secondary-fixed/25" />
      <circle cx="930" cy="214" r="118" className="fill-secondary-fixed" />

      {/* Birds */}
      <g
        className="fill-none stroke-primary/60"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1086 86 q 9 -9 18 0 q 9 -9 18 0" />
        <path d="M1128 118 q 7 -7 14 0 q 7 -7 14 0" />
        <path d="M748 104 q 6 -6 12 0 q 6 -6 12 0" />
      </g>

      {/* City skyline against the sun */}
      <g className="fill-primary-fixed-dim">
        {SKYLINE.map(([x, w, h]) => (
          <rect key={x} x={x} y={240 - h} width={w} height={h + 20} rx="2" />
        ))}
        <path
          d="M945 146 V124"
          className="stroke-primary-fixed-dim"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Far ridge */}
      <path
        d="M0 252 C 200 206, 400 244, 600 222 S 1000 236, 1200 212 S 1440 236, 1440 236 V360 H0 Z"
        className="fill-primary-fixed"
      />

      {/* Middle hills */}
      <path
        d="M0 292 C 180 252, 360 282, 520 266 S 860 300, 1060 272 S 1300 256, 1440 282 V360 H0 Z"
        className="fill-primary-container"
      />

      {/* Stilt house */}
      <g>
        <g className="stroke-primary" strokeWidth="4" strokeLinecap="round">
          <path d="M446 254 V278 M462 254 V276 M478 254 V276 M494 254 V278" />
        </g>
        <rect x="440" y="226" width="60" height="30" rx="2" className="fill-cream" />
        <rect x="462" y="234" width="14" height="22" rx="1" className="fill-primary/80" />
        <path d="M428 230 L470 200 L512 230 Z" className="fill-coral" strokeLinejoin="round" />
        <path
          d="M466 200 l 4 -8 l 4 8"
          className="fill-none stroke-coral"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {PALMS.slice(0, 2).map((palm) => (
        <Palm key={palm.x} {...palm} />
      ))}

      {/* Rice paddies */}
      <path
        d="M0 322 C 300 298, 700 330, 1000 308 S 1300 300, 1440 316 V360 H0 Z"
        className="fill-primary"
      />
      <g className="fill-none stroke-primary-container/70" strokeWidth="2" strokeLinecap="round">
        <path d="M0 338 C 300 318, 700 346, 1000 326 S 1300 320, 1440 334" />
        <path d="M0 352 C 320 334, 720 360, 1020 342 S 1300 338, 1440 350" />
        <path d="M560 360 C 600 340, 660 326, 720 320" />
        <path d="M1120 360 C 1140 340, 1190 326, 1250 318" />
      </g>
      <Palm {...PALMS[2]} />

      {/* The path toward the city and the sun */}
      <path
        d="M300 372 C 340 322, 420 300, 470 282 S 640 266, 760 254 S 900 240, 930 232"
        fill="none"
        className="stroke-cream"
        strokeWidth="5"
        strokeDasharray="2 14"
        strokeLinecap="round"
        mask="url(#vision-path-reveal)"
      />

      {/* Two young people walking it */}
      <g className="fill-secondary-fixed">
        <circle cx="664" cy="242" r="5" />
        <rect x="659" y="249" width="10" height="15" rx="4" />
        <circle cx="688" cy="240" r="5" />
        <rect x="683" y="247" width="10" height="15" rx="4" />
      </g>
    </svg>
  );
}
