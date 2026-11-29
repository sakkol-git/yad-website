"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { observeReveal, settleAfter } from "@/shared/lib/animations/reveal";

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  y?: number;
  scale?: number; // optional scale-in, e.g. 0.95 → 1
  stagger?: number; // total spread of the delays, in seconds (at most 0.24)
}

const DURATION = 1;

/** Reveals its children one after another when the group scrolls into view. */
export function StaggerGroup({
  children,
  className,
  y = 32,
  scale,
  stagger = 0.5,
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spread = Math.min(stagger, 0.24);
    let cancelSettle = () => {};
    const stop = observeReveal(
      el,
      () => {
        const items = Array.from(el.children) as HTMLElement[];
        const step = items.length > 1 ? spread / (items.length - 1) : 0;
        items.forEach((item, i) => item.style.setProperty("--reveal-delay", `${i * step}s`));
        el.setAttribute("data-reveal-group", "hidden");
      },
      () => {
        el.setAttribute("data-reveal-group", "shown");
        cancelSettle = settleAfter(el, "data-reveal-group", (spread + DURATION) * 1000 + 50);
      },
    );
    return () => {
      stop();
      cancelSettle();
    };
  }, [stagger]);

  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-duration": `${DURATION}s`,
    ...(scale ? { "--reveal-scale": scale } : {}),
  } as CSSProperties;

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
