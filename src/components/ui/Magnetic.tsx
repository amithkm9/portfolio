"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { ReactNode } from "react";
import { useRef } from "react";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";

/**
 * Pulls its child toward the pointer while hovered.
 *
 * The wrapper is the hit area and stays put; only the inner layer moves, so
 * the element never runs away from the cursor that is chasing it.
 */
export default function Magnetic({
  children,
  strength = 0.34,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.6 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={`inline-flex ${className ?? ""}`}
    >
      <motion.div style={enabled ? { x: sx, y: sy } : undefined} className="inline-flex">
        {children}
      </motion.div>
    </div>
  );
}
