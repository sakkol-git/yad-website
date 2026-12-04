/*
 * Students from the rural provinces on the path to the city, drawn for the vision landscape.
 * Each figure is drawn in profile facing right (towards the city), about 48 units tall with its
 * feet at the origin, in the Cambodian student uniform: white shirt, navy trousers or skirt.
 *
 * Skin tones have no theme token, so they are set here. Everything else uses theme colours.
 */

const SKIN = ["#a8693f", "#8d5634", "#b97a4c"] as const;

type Arm = "forward" | "books" | "push";

const ARMS: Record<Arm, { elbow: [number, number]; hand: [number, number] }> = {
  forward: { elbow: [2.4, -31.6], hand: [4.6, -27] },
  books: { elbow: [1.6, -31], hand: [4.4, -33.6] },
  push: { elbow: [3.6, -33.2], hand: [6.4, -30.2] },
};

type StudentProps = {
  /** Feet position in the landscape's viewBox. */
  x: number;
  y: number;
  /** 1 is about 48 units tall. */
  scale?: number;
  look: "boy" | "girl";
  skin: number;
  /** Tailwind fill class for the backpack. */
  bag: string;
  /** Which leg leads: 1 near leg forward, -1 near leg back. */
  stride: 1 | -1;
  arm: Arm;
};

function Student({ x, y, scale = 1, look, skin, bag, stride, arm }: StudentProps) {
  const tone = SKIN[skin % SKIN.length];
  const d = 3.6 * stride;
  const front = `M0.6 -25 L${1.4 + d * 0.35} -12.6 L${d} -1.2`;
  const back = `M-0.6 -25 L${-0.6 - d * 0.3} -12.6 L${-d} -1.2`;
  const { elbow, hand } = ARMS[arm];
  const shoulder: [number, number] = [0.4, -37.4];
  const sleeve: [number, number] = [
    shoulder[0] + (elbow[0] - shoulder[0]) * 0.55,
    shoulder[1] + (elbow[1] - shoulder[1]) * 0.55,
  ];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Legs and shoes */}
      {look === "boy" ? (
        <g
          className="fill-none stroke-on-tertiary-container"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.4"
        >
          <path d={back} />
          <path d={front} />
        </g>
      ) : (
        <g fill="none" stroke={tone} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
          <path d={back} />
          <path d={front} />
        </g>
      )}
      <g className="fill-on-surface">
        <ellipse cx={-d + 1} cy={-0.9} rx="2.4" ry="1.15" />
        <ellipse cx={d + 1} cy={-0.9} rx="2.4" ry="1.15" />
      </g>

      {/* Skirt over the legs */}
      {look === "girl" && (
        <path
          d="M-3 -26.2 L3.1 -26.2 L5.2 -13.4 Q0.3 -12.2 -4.8 -13.4 Z"
          className="fill-on-tertiary-container"
        />
      )}

      {/* White shirt, tucked in */}
      <path
        d="M-2.8 -38.6 Q0.4 -40.4 3.3 -38.4 Q3.9 -32 3.2 -25.4 L-2.9 -25.4 Q-3.5 -32 -2.8 -38.6 Z"
        className="fill-surface-container-lowest stroke-primary/35"
        strokeWidth="0.6"
      />
      {look === "boy" && (
        <path
          d="M-2.9 -25.9 L3.2 -25.9"
          className="stroke-on-tertiary-container"
          strokeWidth="1.4"
        />
      )}

      {/* Backpack on the back, with its strap over the shoulder */}
      <rect x="-7.6" y="-38.4" width="5.4" height="11.4" rx="2" className={bag} />
      <path
        d="M-2.6 -38 Q0.6 -39.6 1.8 -30.6"
        className="fill-none stroke-on-surface/60"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Books held against the chest, under the hand */}
      {arm === "books" && (
        <g>
          <rect x="2.6" y="-37.6" width="3" height="7.4" rx="0.5" className="fill-tertiary" />
          <rect x="2.9" y="-36.6" width="2.4" height="5.4" rx="0.3" className="fill-coral" />
        </g>
      )}

      {/* Neck and head */}
      <rect x="-0.5" y="-41.4" width="2" height="3" fill={tone} />
      <circle cx="0.9" cy="-43.8" r="3.7" fill={tone} />
      {look === "boy" ? (
        <path
          d="M-2.9 -43.4 Q-3.3 -48.4 1.2 -47.8 Q4.7 -47.4 4.5 -44.8 Q2.6 -45.8 1 -45 Q-0.2 -43.6 -0.6 -41.8 Q-2.4 -41.8 -2.9 -43.4 Z"
          className="fill-on-surface"
        />
      ) : (
        <path
          d="M-3 -43.4 Q-3.4 -48.6 1.2 -48 Q4.7 -47.6 4.6 -44.6 Q2.6 -45.8 0.8 -45.2 Q-0.4 -44.2 -0.8 -41.2 L-1.2 -35.8 Q-3.6 -35.4 -4 -37.6 Q-3.6 -40.6 -3 -43.4 Z"
          className="fill-on-surface"
        />
      )}

      {/* Near arm: short white sleeve, then the forearm */}
      <path
        d={`M${shoulder[0]} ${shoulder[1]} L${elbow[0]} ${elbow[1]} L${hand[0]} ${hand[1]}`}
        fill="none"
        stroke={tone}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M${shoulder[0]} ${shoulder[1]} L${sleeve[0]} ${sleeve[1]}`}
        className="fill-none stroke-surface-container-lowest"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

/** A bicycle in profile, wheels on the ground, pointing right, with a bundle on the rear rack. */
function Bicycle({ x, y, load }: { x: number; y: number; /** Tailwind fill class. */ load: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fill-none stroke-primary" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="0" cy="-8.6" r="8.2" strokeWidth="1.5" />
        <circle cx="28" cy="-8.6" r="8.2" strokeWidth="1.5" />
        <path
          d="M0 -8.6 L9.4 -22.6 L12.6 -8.6 Z M9.4 -22.6 L23.6 -22.8 L12.6 -8.6 M23.6 -22.8 L28 -8.6"
          strokeWidth="1.4"
        />
        <path d="M23.6 -22.8 L22.6 -28.4 L19.4 -29" strokeWidth="1.4" />
        <path d="M-3.4 -18.4 L8.6 -18.4 M0 -8.6 L2.4 -18.4" strokeWidth="1" />
        <path d="M6.6 -24.4 L11.6 -24.4" strokeWidth="2.4" />
      </g>
      <rect x="-4" y="-25" width="11.4" height="6.2" rx="1.6" className={load} />
    </g>
  );
}

/**
 * Two girls walk ahead while a boy pushes a bicycle with his belongings tied to the rack. Feet
 * sit on the drawn path; figures further along it are slightly smaller. The group stays clear of
 * the palm trunks at x 560 and 604.
 */
export function StudentGroup() {
  return (
    <g>
      <Student
        x={718}
        y={257.4}
        scale={0.9}
        look="girl"
        skin={2}
        bag="fill-tertiary"
        stride={-1}
        arm="forward"
      />
      <Student
        x={684}
        y={259.8}
        scale={0.93}
        look="girl"
        skin={0}
        bag="fill-secondary-fixed"
        stride={1}
        arm="books"
      />
      <Bicycle x={630} y={266.8} load="fill-secondary-fixed" />
      <Student x={644} y={266.6} look="boy" skin={1} bag="fill-coral" stride={1} arm="push" />
    </g>
  );
}
