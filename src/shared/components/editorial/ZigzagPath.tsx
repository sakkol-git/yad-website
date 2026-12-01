/** A dashed, hand-drawn path from one block's photo to the next, which sits on the other side. */
export function ZigzagPath({ flip }: { flip: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 160"
      preserveAspectRatio="none"
      className="my-6 hidden h-40 w-full text-primary/30 lg:block"
    >
      <path
        d={flip ? "M300 4 C 300 120, 900 40, 900 156" : "M900 4 C 900 120, 300 40, 300 156"}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
