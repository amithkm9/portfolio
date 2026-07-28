"use client";

import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import AgentNetwork from "@/components/visuals/AgentNetwork";
import { GithubMark, LinkedinMark } from "@/components/ui/Brand";
import { ActionLink } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/Reveal";
import { CONTAINER } from "@/components/ui/Section";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { useReducedMotion } from "@/lib/hooks";
import { site } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Content lifts and fades as the hero leaves; the network stays put a beat
  // longer so it feels like a layer behind, not a sticker on top.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const netOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* Layer 1 — hairline grid */}
      <div aria-hidden className="grid-bg radial-fade pointer-events-none absolute inset-0 opacity-70" />

      {/* Layer 2 — the agent topology. Masked so it recedes behind the type on
          wide screens and sits as a faint field on narrow ones. */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={reduced ? undefined : { opacity: netOpacity }}
      >
        <AgentNetwork
          className="absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(ellipse_90%_75%_at_50%_50%,#000_35%,transparent_80%)] lg:opacity-100 lg:[mask-image:linear-gradient(100deg,transparent_2%,rgba(0,0,0,0.22)_30%,#000_62%)]"
        />
      </motion.div>

      {/* Layer 3 — floor glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh]"
        style={{
          background:
            "linear-gradient(to top, var(--surface-0) 12%, color-mix(in srgb, var(--surface-0) 55%, transparent) 45%, transparent)",
        }}
      />

      <motion.div
        className={`relative z-10 ${CONTAINER}`}
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-8 flex items-center gap-3 sm:mb-10"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan text-cyan" />
          <span className="label overflow-hidden text-ellipsis whitespace-nowrap text-muted">
            AI Engineer · Agents · LLMs · Computer Vision
          </span>
        </motion.div>

        {/* Headline. Words 5+ ("THINK & ACT.") carry the animated gradient. */}
        <RevealText
          as="h1"
          lines={["I BUILD INTELLIGENT", "SYSTEMS THAT", "THINK & ACT."]}
          accentFrom={5}
          delay={0.15}
          className="display max-w-[16ch] text-[length:var(--text-display)] text-text"
        />

        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          className="mt-8 max-w-[46ch] text-base leading-relaxed text-muted sm:mt-10 sm:text-lg"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12"
        >
          <ActionLink
            href="#work"
            variant="solid"
            icon={<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
            onClick={(e) => {
              e.preventDefault();
              scrollToId("work");
            }}
          >
            Explore Work
          </ActionLink>

          <ActionLink href={site.github} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
            <span className="flex items-center gap-2">
              <GithubMark className="h-4 w-4" />
              GitHub
            </span>
          </ActionLink>

          <ActionLink href={site.linkedin} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
            <span className="flex items-center gap-2">
              <LinkedinMark className="h-4 w-4" />
              LinkedIn
            </span>
          </ActionLink>

          <ActionLink
            href={site.resume}
            variant="ghost"
            magnetic={false}
            icon={<ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />}
          >
            Resume
          </ActionLink>
        </motion.div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0 }}
          animate={reduced ? undefined : { opacity: 1 }}
          transition={{ duration: 1, delay: 1.15 }}
          className="mt-12 flex items-center gap-2.5 sm:mt-16"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-violet text-violet" />
          <span className="label text-dim">{site.location}</span>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="pointer-events-none absolute inset-x-0 bottom-7 z-10 hidden justify-center sm:flex"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="label text-dim">Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-line-strong to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
