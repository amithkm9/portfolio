"use client";

import Portrait from "@/components/visuals/Portrait";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { aboutKeywords, education } from "@/lib/site";

export default function About() {
  return (
    <Section id="about">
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
            accentFrom={12}
            amount={0.35}
            className="display text-[length:var(--text-headline)] text-text"
          />

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[58ch] text-base leading-relaxed text-muted">
              Student-researcher in Artificial Intelligence at CentraleSupélec, Paris. I work at the
              intersection of research and engineering — autonomous agents, multi-agent systems, LLM
              infrastructure, and the production backend that turns a model prototype into a reliable
              product.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="label mt-8 mb-4 text-dim">Research interests</p>
            <div className="flex flex-wrap gap-2">
              {aboutKeywords.map((word) => (
                <span
                  key={word}
                  className="border border-line px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted transition-colors duration-300 hover:border-blue/40 hover:text-blue"
                >
                  {word}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-0 border-t border-line sm:grid-cols-2">
            {education.map((edu, i) => (
              <Reveal key={edu.school} delay={0.12 + i * 0.08}>
                <div className={`py-6 ${i === 0 ? "sm:pr-8" : "sm:border-l sm:border-line sm:pl-8"}`}>
                  {i === 0 ? (
                    <p className="label mb-5 text-dim">Education</p>
                  ) : (
                    <p className="label mb-5 hidden text-dim sm:block sm:invisible">Education</p>
                  )}
                  <p className="font-mono text-xs tracking-wide text-blue">{edu.years}</p>
                  <p className="mt-3 text-sm font-medium text-text">{edu.degree}</p>
                  <p className="mt-1 text-sm text-muted">{edu.school}</p>
                  <p className="label mt-3 text-dim">{edu.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
