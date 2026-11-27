"use client";

import type { MouseEvent } from "react";

export function SkipToContent() {
  function focusContent(event: MouseEvent<HTMLAnchorElement>) {
    const target = [...document.querySelectorAll<HTMLElement>("#main-content")].find(
      (element) => element.getClientRects().length > 0,
    );
    if (!target) return;

    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }

  return (
    <a
      href="#main-content"
      onClick={focusContent}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-on-primary focus:rounded-md"
    >
      Skip to main content
    </a>
  );
}
