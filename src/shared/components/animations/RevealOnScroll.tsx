"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { observeReveal, settleAfter } from "@/shared/lib/animations/reveal";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  y?: number; // px to travel from, default 40
  x?: number; // px to travel horizontally, optional
  scale?: number; // optional scale to grow from, e.g. 0 or 0.95
  delay?: number; // seconds
  duration?: number; // seconds
  as?: "div" | "section" | "article" | "span" | "p";
}

/** Fades and slides its content in when it scrolls into view. Visible from the first paint when on screen. */
export function RevealOnScroll({
  children,
  className,
  y = 40,
  x,
  scale,
  delay = 0,
  duration = 1.2,
  as: Tag = "div",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelSettle = () => {};
    const stop = observeReveal(
      el,
      () => el.setAttribute("data-reveal", "hidden"),
      () => {
        el.setAttribute("data-reveal", "shown");
        cancelSettle = settleAfter(el, "data-reveal", (delay + duration) * 1000 + 50);
      },
    );
    return () => {
      stop();
      cancelSettle();
    };
  }, [delay, duration]);

  const style = {
    ...(x !== undefined ? { "--reveal-x": `${x}px`, "--reveal-y": "0px" } : {}),
    ...(x === undefined && y !== 40 ? { "--reveal-y": `${y}px` } : {}),
    ...(scale !== undefined ? { "--reveal-scale": scale } : {}),
    ...(delay ? { "--reveal-delay": `${delay}s` } : {}),
    ...(duration !== 1.2 ? { "--reveal-duration": `${duration}s` } : {}),
  } as CSSProperties;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Comp = Tag as any;
  return (
    <Comp ref={ref} className={className} style={style}>
      {children}
    </Comp>
  );
}
