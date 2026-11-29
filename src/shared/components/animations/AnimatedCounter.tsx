"use client";

import { useEffect, useRef } from "react";
import { observeReveal } from "@/shared/lib/animations/reveal";

interface AnimatedCounterProps {
  value: number;
  duration?: number; // seconds
  prefix?: string;
  suffix?: string;
  className?: string;
  decimals?: number;
}

/**
 * Counts up to `value` when it scrolls into view. The final number is in the HTML from the start and
 * stays as it is when already on screen, so readers and screen readers always get the real figure.
 */
export function AnimatedCounter({
  value,
  duration = 2,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString(undefined, { maximumFractionDigits: decimals })}${suffix}`;
  const finalText = format(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const stop = observeReveal(
      el,
      () => {
        el.textContent = format(0);
      },
      () => {
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / (duration * 1000));
          const eased = 1 - (1 - t) * (1 - t); // ease-out
          el.textContent = t < 1 ? format(value * eased) : finalText;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
    );
    return () => {
      stop();
      cancelAnimationFrame(frame);
      el.textContent = finalText;
    };
    // format is derived from the listed values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, prefix, suffix, decimals, finalText]);

  return (
    <span className={className}>
      <span className="sr-only">{finalText}</span>
      <span ref={ref} aria-hidden="true">
        {finalText}
      </span>
    </span>
  );
}
