"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/hooks";

export const CONTAINER = "mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16";

/** `Ch. 01 ——— Profil` — a research-journal chapter mark. */
export function SectionLabel({ index, title }: { index: string; title: string }) {
  const reduced = useReducedMotion();

  return (
    <div className="flex items-center gap-4">
      <span className="label whitespace-nowrap text-dim">
        <span className="text-blue/70">Ch.</span>
        <span className="mx-1.5 text-text">{index}</span>
      </span>
      <motion.span
        aria-hidden
        className="h-px w-10 origin-left bg-line-strong sm:w-16"
        initial={reduced ? undefined : { scaleX: 0 }}
        whileInView={reduced ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <span className="label text-muted">{title}</span>
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  grid = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  grid?: boolean;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 sm:py-32 lg:py-44 ${className ?? ""}`}>
      {grid && <div aria-hidden className="grid-bg radial-fade pointer-events-none absolute inset-0" />}
      <div className={`relative ${CONTAINER}`}>{children}</div>
    </section>
  );
}
