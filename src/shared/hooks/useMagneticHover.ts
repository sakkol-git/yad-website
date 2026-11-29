import { useRef, useCallback } from "react";

// Keeps the Button's colour feedback while adding the movement.
const transition = (move: string) =>
  `color var(--motion-feedback), background-color var(--motion-feedback), border-color var(--motion-feedback), opacity var(--motion-feedback), translate ${move}`;

const enabled = () =>
  window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

/**
 * Magnetic hover for a primary call to action: the button leans a little toward the pointer and
 * springs back when it leaves. Mouse only, and off when reduced motion is preferred.
 *
 * The button's position is read once when the pointer enters (not on every move), and it moves with
 * the compositor-only `translate` property, leaving the button's own transforms and colour
 * transitions alone.
 *
 * @param strength — How far (as a proportion of the pointer's distance from centre) the button moves.
 */
export function useMagneticHover(strength: number = 0.3) {
  const ref = useRef<HTMLElement>(null);
  const centre = useRef<{ x: number; y: number } | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el || !enabled()) return;
      if (!centre.current) {
        const rect = el.getBoundingClientRect();
        centre.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      }
      el.style.transition = transition("0.4s cubic-bezier(0.33, 1, 0.68, 1)");
      el.style.translate = `${(e.clientX - centre.current.x) * strength}px ${(e.clientY - centre.current.y) * strength}px`;
    },
    [strength],
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    centre.current = null;
    if (!el) return;
    // Spring back with a slight overshoot.
    el.style.transition = transition("0.6s cubic-bezier(0.34, 1.56, 0.64, 1)");
    el.style.translate = "";
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
