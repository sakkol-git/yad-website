"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { observeReveal, settleAfter } from "@/shared/lib/animations/reveal";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
}

const WORD_STAGGER = 0.045;

/** A heading whose words rise in one after another when it scrolls into view. */
export function TextReveal({ text, className, as: Tag = "h2", delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelSettle = () => {};
    const stop = observeReveal(
      el,
      () => el.setAttribute("data-reveal-text", "hidden"),
      () => {
        el.setAttribute("data-reveal-text", "shown");
        cancelSettle = settleAfter(
          el,
          "data-reveal-text",
          (delay + words.length * WORD_STAGGER + 1.2) * 1000,
        );
      },
    );
    return () => {
      stop();
      cancelSettle();
    };
  }, [delay, words.length]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Comp = Tag as any;
  // Real spaces between the words, so the heading's text (for screen readers, search engines and
  // copying) is the sentence itself, written once.
  return (
    <Comp ref={ref} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="inline-block overflow-hidden pb-[0.08em]">
            <span
              className="word-inner inline-block"
              style={{ "--reveal-delay": `${delay + i * WORD_STAGGER}s` } as CSSProperties}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </Comp>
  );
}
