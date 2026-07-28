"use client";

import { motion } from "motion/react";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { achievements } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Editorial rather than card-based: four rules, four numbers, four awards set
 * large. The whole row is the hover target.
 */
export default function Achievements() {
  const reduced = useReducedMotion();

  return (
    <Section id="recognition">
      <SectionLabel index="04" title="Recognition" />
      <h2 className="sr-only">Recognition</h2>

      <ul className="mt-14 sm:mt-20">
        {achievements.map((a, i) => (
          <li key={a.index} className="group relative">
            {/* Rule draws itself in as the row arrives */}
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left bg-line"
              initial={reduced ? undefined : { scaleX: 0 }}
              whileInView={reduced ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1, ease: EASE }}
            />

            {/* Hover wash */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "linear-gradient(90deg, rgba(155,109,255,0.09), transparent 62%)" }}
            />

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 30 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: i * 0.06, ease: EASE }}
              className="relative grid items-baseline gap-x-6 gap-y-3 px-1 py-9 sm:py-12 lg:grid-cols-12 lg:py-14"
            >
              <span className="label text-dim transition-colors duration-500 group-hover:text-cyan lg:col-span-1">
                {a.index}
              </span>

              <span className="text-sm text-muted transition-colors duration-500 group-hover:text-text lg:col-span-5">
                {a.org}
              </span>

              <span className="display text-[clamp(1.75rem,4.6vw,3.4rem)] text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 lg:col-span-6 lg:text-right">
                {a.award}
              </span>
            </motion.div>
          </li>
        ))}

        {/* Closing rule */}
        <li aria-hidden className="h-px bg-line" />
      </ul>
    </Section>
  );
}
