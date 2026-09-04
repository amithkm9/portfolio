"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { GithubMark } from "@/components/ui/Brand";
import { ActionLink } from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { achievements, publications } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Achievements() {
  const reduced = useReducedMotion();

  return (
    <Section id="recognition">
      <SectionLabel index="05" title="Recognition" />
      <h2 className="sr-only">Recognition</h2>

      <ul className="mt-14 sm:mt-20">
        {achievements.map((a, i) => (
          <li key={a.index} className="group relative">
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left bg-line"
              initial={reduced ? undefined : { scaleX: 0 }}
              whileInView={reduced ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1, ease: EASE }}
            />

            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "linear-gradient(90deg, var(--wash-violet), transparent 62%)" }}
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

              <span className="display text-[clamp(1.75rem,4.6vw,3.4rem)] text-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 lg:col-span-6 lg:text-right">
                {a.award}
              </span>
            </motion.div>
          </li>
        ))}

        <li aria-hidden className="h-px bg-line" />
      </ul>

      <div className="mt-16 sm:mt-20">
        <div className="mb-6 flex items-center gap-3">
          <span className="label text-dim">
            <span className="text-blue/70">Fig.</span> 05 · publication
          </span>
          <span className="h-px flex-1 bg-line" />
          <span className="label text-dim">IEEE ICSFT</span>
        </div>

        {publications.map((paper) => (
          <Reveal key={paper.repoUrl} amount={0.3}>
            <Frame
              label={`${paper.kind} · ${paper.year}`}
              caption={paper.venue}
              className="border border-line bg-surface/30 p-6 sm:p-8"
            >
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-[64ch]">
                  <p className="label text-cyan">{paper.venue}</p>
                  <h3 className="display mt-4 text-[clamp(1.4rem,3vw,2.2rem)] text-text">{paper.short}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{paper.title}</p>
                </div>
                <ActionLink href={paper.repoUrl} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                  <span className="flex items-center gap-2">
                    <GithubMark className="h-4 w-4" />
                    Read paper
                  </span>
                </ActionLink>
              </div>
            </Frame>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
