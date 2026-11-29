"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades the new page in after a client-side navigation.
 *
 * The first page load is never animated: the server-rendered page is shown as soon as it arrives,
 * and hiding it again after JavaScript loads would delay what the visitor sees (and the page's
 * Largest Contentful Paint). Uses the Web Animations API, which runs on the compositor and leaves
 * no styles behind.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || pathname === firstPath.current) return;
    firstPath.current = "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 260, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
    );
    return () => animation.cancel();
  }, [pathname]);

  return <div ref={containerRef}>{children}</div>;
}
