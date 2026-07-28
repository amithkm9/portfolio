"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { GithubMark } from "@/components/ui/Brand";
import { ActionLink } from "@/components/ui/Button";
import Counter from "@/components/ui/Counter";
import GlowCard from "@/components/ui/GlowCard";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { featured } from "@/lib/site";

export default function Featured() {
  return (
    <Section id="work" className="overflow-hidden">
      {/* A single violet bloom anchors the centrepiece without a card around it */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 left-1/2 h-[520px] w-[820px] max-w-[130vw] -translate-x-1/2 opacity-60"
        style={{ background: "radial-gradient(ellipse, var(--bloom-violet), transparent 68%)" }}
      />

      <div className="relative">
        <SectionLabel index="03" title="Featured Work" />

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {featured.badges.map((b) => (
              <span
                key={b}
                className="label border border-violet/30 bg-violet/[0.08] px-3 py-1.5 text-violet"
              >
                {b}
              </span>
            ))}
          </div>
        </Reveal>

        <RevealText
          as="h2"
          lines={[featured.name]}
          accentFrom={0}
          amount={0.4}
          className="display mt-6 text-[length:var(--text-mega)] text-text"
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="text-lg font-medium text-text sm:text-xl">{featured.subtitle}</p>
          </Reveal>
          <Reveal delay={0.14} className="lg:col-span-5 lg:col-start-8">
            <p className="text-base leading-relaxed text-muted">{featured.description}</p>
          </Reveal>
        </div>

        <Pipeline />

        {/* Metrics */}
        <div className="mt-20 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
          {featured.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.05} amount={0.4} className="bg-ink">
              <GlowCard bordered={false} accent="var(--rgb-violet)" className="h-full bg-ink p-6 sm:p-8">
                <Counter
                  value={m.value}
                  prefix={m.prefix}
                  suffix={m.suffix}
                  className="text-gradient block font-mono text-[clamp(1.9rem,4.4vw,3.1rem)] font-medium tracking-tight"
                />
                <p className="label mt-3 text-muted transition-colors duration-500 group-hover:text-text">
                  {m.label}
                </p>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        {/* Stack + actions */}
        <div className="mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="label mb-5 text-dim">Built with</p>
            <div className="flex max-w-[54ch] flex-wrap gap-x-3 gap-y-2.5">
              {featured.stack.map((t) => (
                <span
                  key={t}
                  className="border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors duration-300 hover:border-cyan/40 hover:text-cyan"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              <ActionLink
                href={featured.liveUrl}
                external
                variant="solid"
                icon={<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
              >
                View Project
              </ActionLink>
              <ActionLink href={featured.repoUrl} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                <span className="flex items-center gap-2">
                  <GithubMark className="h-4 w-4" />
                  GitHub
                </span>
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ── The ML pipeline ──────────────────────────────────────────────────── */

const STEP_MS = 620;
const HOLD_MS = 1500;

/**
 * CAMERA → MEDIAPIPE → LANDMARKS → LSTM → GESTURE → AI TUTOR.
 *
 * A signal walks the chain on a loop: each connector fills, then the next
 * stage lights. Layout is CSS (column on mobile, row on desktop); the fill
 * animates uniform `scale` from the top-left origin so the same transform
 * works on either axis.
 */
function Pipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const stages = featured.pipeline;

  const [step, setStep] = useState(-1);

  // Reduced motion shows the finished pipeline: every stage lit, nothing moving.
  const active = reduced ? stages.length - 1 : step;

  useEffect(() => {
    if (reduced || !inView) return;

    let timer: ReturnType<typeof setTimeout>;
    let i = -1;

    const tick = () => {
      i = i + 1;
      if (i >= stages.length) {
        i = -1;
        setStep(-1);
        timer = setTimeout(tick, STEP_MS);
        return;
      }
      setStep(i);
      timer = setTimeout(tick, i === stages.length - 1 ? HOLD_MS : STEP_MS);
    };

    timer = setTimeout(tick, 250);
    return () => clearTimeout(timer);
  }, [inView, reduced, stages.length]);

  return (
    <div ref={ref} className="mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="label text-dim">Inference Pipeline</span>
        <span className="h-px flex-1 bg-line" />
        <span className="label text-dim">~100ms end to end</span>
      </div>

      <div className="flex flex-col items-stretch lg:flex-row lg:items-center">
        {stages.map((stage, i) => (
          <Fragment key={stage.name}>
            {i > 0 && <Connector active={active >= i} />}
            <Stage stage={stage} active={active >= i} leading={active === i} index={i} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function Connector({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden
      className="relative mx-auto h-7 w-px shrink-0 bg-line lg:mx-0 lg:h-px lg:w-auto lg:min-w-6 lg:flex-1"
    >
      <motion.div
        className="h-full w-full origin-top-left"
        style={{ background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))" }}
        initial={false}
        animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function Stage({
  stage,
  active,
  leading,
  index,
}: {
  stage: { name: string; note: string };
  active: boolean;
  leading: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex-1 border px-4 py-4 text-center transition-colors duration-500 lg:px-3 lg:py-5 ${
        active ? "border-violet/50 bg-violet/[0.07]" : "border-line bg-ink"
      }`}
      style={leading ? { boxShadow: "0 0 26px var(--glow-violet)" } : undefined}
    >
      <p
        className={`label transition-colors duration-500 ${active ? "text-text" : "text-muted"}`}
      >
        {stage.name}
      </p>
      <p className="mt-2 text-[11px] leading-snug text-dim">{stage.note}</p>
    </motion.div>
  );
}
