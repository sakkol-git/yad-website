"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { gsap, ScrollTrigger, LENIS_EASE } from "./gsap-config";
import { useReducedMotion } from "./use-reduced-motion";

function GsapLenisSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    lenis.on("scroll", ScrollTrigger.update);

    function update(time: number) {
      lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return null;
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);

  useEffect(() => {
    // Detect if device has a touch screen
    const checkTouch = () => {
      return (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches
      );
    };
    setIsTouchDevice(checkTouch());
  }, []);

  // Keep the page subtree mounted when native scrolling preferences change.
  return (
    <>
      {!reducedMotion && !isTouchDevice && (
        <ReactLenis
          root
          autoRaf={false}
          options={{
            duration: 1.4,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            syncTouch: false,
            easing: LENIS_EASE,
          }}
        >
          <GsapLenisSync />
        </ReactLenis>
      )}
      {children}
    </>
  );
}
