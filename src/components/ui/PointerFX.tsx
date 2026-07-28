"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";
import { subscribePointer } from "@/lib/pointer";

/**
 * Custom cursor + mouse-following spotlight, driven off the shared pointer
 * store so the whole page costs one listener.
 *
 * Desktop only: coarse pointers get neither, and the native cursor is only
 * hidden once we know a fine pointer exists.
 */
export default function PointerFX() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  // The dot tracks exactly; the ring lags on a spring. That gap is the effect.
  const ringX = useSpring(x, { stiffness: 340, damping: 32, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 340, damping: 32, mass: 0.5 });
  const glowX = useSpring(x, { stiffness: 42, damping: 22, mass: 1.1 });
  const glowY = useSpring(y, { stiffness: 42, damping: 22, mass: 1.1 });

  useEffect(() => {
    if (!enabled) return;
    return subscribePointer((s) => {
      x.set(s.x);
      y.set(s.y);
      setVisible(s.active);
    });
  }, [enabled, x, y]);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("hide-cursor");

    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      setHovering(Boolean(target?.closest?.("a, button, [data-cursor]")));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });

    return () => {
      document.documentElement.classList.remove("hide-cursor");
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      {/* Spotlight — a wide, very soft wash that keeps the page feeling lit */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          x: glowX,
          y: glowY,
          width: 620,
          height: 620,
          opacity: visible ? 1 : 0,
          background:
            "radial-gradient(circle, rgba(76,125,255,0.10) 0%, rgba(155,109,255,0.055) 34%, transparent 66%)",
          transition: "opacity 400ms ease",
        }}
      />

      {/* Lagging ring */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 46 : 26,
          height: hovering ? 46 : 26,
          opacity: visible ? (hovering ? 1 : 0.55) : 0,
          borderColor: hovering ? "rgba(53,224,240,0.85)" : "rgba(255,255,255,0.4)",
          scale: pressed ? 0.82 : 1,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      />

      {/* Exact dot */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{ x, y }}
        animate={{
          width: hovering ? 4 : 6,
          height: hovering ? 4 : 6,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 600, damping: 34 }}
      />
    </div>
  );
}
