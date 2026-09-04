"use client";

import { ArrowUpRight } from "lucide-react";
import { Fragment } from "react";
import { motion } from "motion/react";
import { GithubMark } from "@/components/ui/Brand";
import { ActionLink } from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import GlowCard from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { projects } from "@/lib/site";

export default function Projects() {
  const reduced = useReducedMotion();

  return (
    <Section id="projects">
      <SectionLabel index="04" title="Projects" />

      <div className="mt-8 flex items-center gap-4">
        <Reveal delay={0.05}>
          <p className="max-w-[52ch] text-base leading-relaxed text-muted">
            Selected systems — each one an agent loop, not a demo. Hover a card to see the
            path a request takes through it.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.1} amount={0.2}>
            <GlowCard
              accent={i === 0 ? "var(--rgb-violet)" : "var(--rgb-cyan)"}
              className="flex h-full flex-col p-7 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="label text-dim">
                    <span className="text-blue/70">Ch.</span> 0{i + 1}
                  </span>
                  <h3 className="display mt-3 text-2xl text-text sm:text-3xl">{project.name}</h3>
                </div>
                <motion.div
                  className="mt-1 h-2.5 w-2.5 shrink-0 rotate-45"
                  style={{
                    background: i === 0 ? "var(--accent-violet)" : "var(--accent-cyan)",
                    boxShadow: `0 0 16px ${i === 0 ? "var(--glow-violet)" : "var(--glow-cyan)"}`,
                  }}
                  animate={reduced ? undefined : { opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.badges.map((badge) => (
                  <span
                    key={badge}
                    className={`label border px-2.5 py-1 ${
                      i === 0
                        ? "border-violet/30 bg-violet/[0.08] text-violet"
                        : "border-cyan/30 bg-cyan/[0.08] text-cyan"
                    }`}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <p className="mt-6 flex-1 text-base leading-relaxed text-muted">{project.description}</p>

              <Frame className="mt-7 border border-line bg-ink/40 p-4">
                <p className="label mb-4 text-dim">Agent loop</p>
                <div className="flex flex-col gap-0 sm:flex-row sm:items-stretch">
                  {project.loop.map((stage, si) => (
                    <Fragment key={stage.name}>
                      {si > 0 && (
                        <span
                          aria-hidden
                          className="trace-rule mx-auto h-4 w-px shrink-0 sm:mx-0 sm:h-auto sm:w-4 sm:min-w-4 sm:self-center"
                        />
                      )}
                      <div className="flex-1 py-1 sm:py-0 sm:text-center">
                        <p className="font-mono text-[10px] tracking-[0.16em] text-text">{stage.name}</p>
                        <p className="mt-1 text-[11px] text-dim">{stage.note}</p>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </Frame>

              <div className="my-7 h-px w-full bg-line" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors duration-300 hover:border-cyan/40 hover:text-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ActionLink href={project.repoUrl} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                  <span className="flex items-center gap-2">
                    <GithubMark className="h-4 w-4" />
                    Source
                  </span>
                </ActionLink>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
