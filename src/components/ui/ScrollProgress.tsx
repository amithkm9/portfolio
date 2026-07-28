"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline progress rail pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.0008 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[80] h-px origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--accent-blue) 0%, var(--accent-violet) 48%, var(--accent-cyan) 100%)",
        boxShadow: "0 0 12px var(--glow-violet)",
      }}
    />
  );
}
