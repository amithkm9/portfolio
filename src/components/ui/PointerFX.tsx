"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";
import { subscribePointer } from "@/lib/pointer";

/**
 * A soft spotlight that follows the pointer. The native cursor stays —
 * recruiters should be able to click GitHub and the CV without a fake one.
 */
export default function PointerFX() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [visible, setVisible] = useState(false);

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

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          x: glowX,
          y: glowY,
          width: 620,
          height: 620,
          opacity: visible ? 1 : 0,
          background:
            "radial-gradient(circle, var(--spotlight-blue) 0%, var(--spotlight-violet) 34%, transparent 66%)",
          transition: "opacity 400ms ease",
        }}
      />
    </div>
  );
}
