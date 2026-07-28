"use client";

import { motion } from "motion/react";
import Portrait from "@/components/visuals/Portrait";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { aboutKeywords, education } from "@/lib/site";

/**
 * Fixed drift parameters — one per keyword, in source order. Hardcoded rather
 * than random so the server and client render identically.
 */
const DRIFT = [
  { top: "6%", left: "3%", dur: 11, dy: -14, delay: 0 },
  { top: "20%", left: "78%", dur: 13, dy: 12, delay: 0.6 },
  { top: "40%", left: "1%", dur: 9.5, dy: 10, delay: 1.2 },
  { top: "68%", left: "6%", dur: 12.5, dy: -12, delay: 0.3 },
  { top: "86%", left: "22%", dur: 10.5, dy: 13, delay: 1.6 },
  { top: "90%", left: "58%", dur: 14, dy: -11, delay: 0.9 },
  { top: "74%", left: "88%", dur: 11.5, dy: 14, delay: 2.1 },
  { top: "50%", left: "92%", dur: 10, dy: -13, delay: 1.4 },
  { top: "10%", left: "58%", dur: 12, dy: 11, delay: 2.4 },
  { top: "30%", left: "42%", dur: 13.5, dy: -10, delay: 0.2 },
] as const;

export default function About() {
  const reduced = useReducedMotion();

  return (
    <Section id="about" className="overflow-hidden">
      {/* Drifting vocabulary. Decorative, desktop only, well behind the text. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {aboutKeywords.map((word, i) => {
          const d = DRIFT[i % DRIFT.length];
          return (
            <motion.span
              key={word}
              className="label absolute whitespace-nowrap text-white/[0.13]"
              style={{ top: d.top, left: d.left }}
              animate={reduced ? undefined : { y: [0, d.dy, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
            >
              {word}
            </motion.span>
          );
        })}
      </div>

      <div className="relative">
        <SectionLabel index="01" title="About" />

        <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <Portrait />
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <RevealText
              as="h2"
              lines={[
                "I’m interested in the point",
                "where AI stops generating",
                "answers and starts",
                "taking actions.",
              ]}
              // Word 12 onward — "taking actions." — carries the gradient.
              accentFrom={12}
              amount={0.35}
              className="display text-[length:var(--text-headline)] text-white"
            />

            <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-12">
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-muted">
                  I work across autonomous AI agents, LLM infrastructure, computer vision, multimodal systems
                  and the backend engineering that holds them together — the retrieval layer, the tool
                  surface, the caching, the APIs. Most of what I build is the unglamorous half: the part that
                  decides whether a model demo becomes a product.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="border-l border-line pl-5">
                  <p className="label mb-3 text-dim">Education</p>
                  <p className="text-sm font-medium text-text">{education.degree}</p>
                  <p className="mt-1 text-sm text-muted">{education.school}</p>
                  <p className="label mt-3 text-dim">{education.years}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
