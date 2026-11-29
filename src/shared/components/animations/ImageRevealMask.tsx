"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { observeReveal, settleAfter } from "@/shared/lib/animations/reveal";

/** Uncovers an image from the bottom up when it scrolls into view. */
export function ImageRevealMask({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelSettle = () => {};
    const stop = observeReveal(
      el,
      () => el.setAttribute("data-reveal-mask", "hidden"),
      () => {
        el.setAttribute("data-reveal-mask", "shown");
        cancelSettle = settleAfter(el, "data-reveal-mask", 1250);
      },
    );
    return () => {
      stop();
      cancelSettle();
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      {children}
    </div>
  );
}
