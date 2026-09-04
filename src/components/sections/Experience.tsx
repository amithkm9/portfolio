"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import Frame from "@/components/ui/Frame";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { experience } from "@/lib/site";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 78%", "end 55%"] });
  const railScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Which area's explanation is showing. Hover on desktop, tap on touch.
  const [active, setActive] = useState(0);

  return (
    <Section id="experience" grid>
      <SectionLabel index="02" title="Experience" />

      <div ref={ref} className="relative mt-14 sm:mt-20">
        {/* Timeline rail — fills as the section is read */}
        <div aria-hidden className="absolute top-2 bottom-0 left-0 hidden w-px bg-line lg:block">
          <motion.div
            className="h-full w-full origin-top"
            style={{
              scaleY: reduced ? 1 : railScale,
              background:
                "linear-gradient(to bottom, var(--accent-cyan), var(--accent-violet) 45%, var(--accent-blue))",
              boxShadow: "0 0 14px var(--glow-violet)",
            }}
          />
        </div>

        <div className="lg:pl-14">
          {/* Header */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
            <div className="relative">
              <span
                aria-hidden
                className="absolute top-[0.55em] -left-14 hidden h-2.5 w-2.5 -translate-x-[5px] rotate-45 bg-cyan lg:block"
                style={{ boxShadow: "0 0 16px var(--glow-cyan)" }}
              />
              <RevealText
                as="h2"
                lines={[experience.company]}
                className="display text-[length:var(--text-headline)] text-text"
              />
            </div>

            <Reveal delay={0.1} className="flex flex-col gap-2 sm:items-end">
              <span className="text-sm font-medium text-text">{experience.title}</span>
              <span className="label text-dim">{experience.period}</span>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[62ch] text-base leading-relaxed text-muted">{experience.summary}</p>
          </Reveal>

          <div className="mt-14">
            <div className="mb-4 flex items-center gap-3">
              <span className="label text-dim">Impact</span>
              <span className="h-px flex-1 bg-line" />
              <span className="label text-dim">Fig. 02</span>
            </div>
            <Frame className="border border-line">
              <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
                {experience.metrics.map((m, i) => (
                  <Metric key={m.label} metric={m} index={i} />
                ))}
                <div className="hidden bg-ink sm:block" />
              </div>
            </Frame>
          </div>

          {/* Areas */}
          <div className="mt-16">
            <p className="label mb-6 text-dim">Areas worked on</p>

            <div className="flex flex-wrap gap-2.5">
              {experience.areas.map((area, i) => (
                <button
                  key={area.name}
                  type="button"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`border px-3.5 py-2 font-mono text-xs tracking-wide transition-all duration-300 ${
                    active === i
                      ? "border-violet/60 bg-violet/[0.12] text-text"
                      : "border-line text-muted hover:border-line-strong hover:text-text"
                  }`}
                >
                  {area.name}
                </button>
              ))}
            </div>

            {/* One shared explanation panel — hovering chips swaps the text
                instead of expanding eight of them and shoving the page around. */}
            <div className="relative mt-6 min-h-[92px] border-l border-violet/40 pl-5 sm:min-h-[76px]">
              {experience.areas.map((area, i) => (
                <motion.p
                  key={area.name}
                  aria-hidden={active !== i}
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 8 }}
                  transition={{ duration: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`max-w-[64ch] text-sm leading-relaxed text-muted ${
                    active === i ? "relative" : "pointer-events-none absolute inset-x-0 top-0 pl-0"
                  }`}
                >
                  <span className="font-medium text-text">{area.name} — </span>
                  {area.detail}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/**
 * A metric tile. When the value reads "before → after" the two halves are
 * rendered separately so the improvement is the thing you see, not the string.
 */
function Metric({
  metric,
  index,
}: {
  metric: { value: string; label: string; note: string };
  index: number;
}) {
  const parts = metric.value.split("→").map((s) => s.trim());
  const isDelta = parts.length === 2;

  return (
    <Reveal delay={index * 0.06} amount={0.4} className="h-full bg-ink">
      <GlowCard accent="var(--rgb-cyan)" bordered={false} className="h-full bg-ink p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {isDelta ? (
            <>
              <span className="font-mono text-lg text-dim line-through decoration-dim/50 sm:text-xl">
                {parts[0]}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet transition-transform duration-500 group-hover:translate-x-1" />
              <span className="text-gradient font-mono text-2xl font-medium sm:text-3xl">{parts[1]}</span>
            </>
          ) : (
            <span className="text-gradient font-mono text-3xl font-medium sm:text-4xl">{metric.value}</span>
          )}
        </div>

        <p className="label mt-4 text-text">{metric.label}</p>
        <p className="mt-3 max-w-[38ch] text-[13px] leading-relaxed text-dim transition-colors duration-500 group-hover:text-muted">
          {metric.note}
        </p>
      </GlowCard>
    </Reveal>
  );
}
