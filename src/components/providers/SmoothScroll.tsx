"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/hooks";

let lenis: Lenis | null = null;

/** Smooth-scroll to an element id. Falls back to native scroll when Lenis is off. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }
}

/**
 * Lenis wheel smoothing. Deliberately not mounted when the visitor prefers
 * reduced motion — hijacking the scroll is itself motion.
 */
export default function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const instance = new Lenis({
      duration: 1.05,
      // Expo-out: fast pickup, long settle. Reads as weight, not lag.
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
      wheelMultiplier: 0.95,
    });
    lenis = instance;

    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis = null;
    };
  }, [reduced]);

  return null;
}
