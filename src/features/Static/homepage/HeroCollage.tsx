"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/shared/lib/animations/gsap-config";
import { useReducedMotion } from "@/shared/lib/animations/use-reduced-motion";

/**
 * Lets the hero's photo stickers drift apart at different speeds during the first screen of scroll.
 * Each child marked `data-depth` moves up by `depth × 60px` on wide screens.
 * Static on phones and when reduced motion is preferred.
 */
export function HeroCollage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      const root = ref.current;
      // Only beside the headline (lg+). On phones the collage sits below the text and drifting
      // would push stickers onto the program links above it.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-depth]", root).forEach((el) => {
          const depth = Number(el.dataset.depth) || 0;
          gsap.to(el, {
            y: -depth * 60,
            ease: "none",
            scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: 0.6 },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
