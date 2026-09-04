"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { GithubMark, LinkedinMark, MediumMark } from "@/components/ui/Brand";
import { ActionLink } from "@/components/ui/Button";
import Frame from "@/components/ui/Frame";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { CONTAINER } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { site } from "@/lib/site";

const FlowField = dynamic(() => import("@/components/visuals/FlowField"), { ssr: false });

const CLOSERS = ["Agents.", "Multi-agent systems.", "LLM infrastructure.", "Research."];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [showField, setShowField] = useState(false);

  useEffect(() => {
    if (reduced || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowField(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      ref={ref}
      id="contact"
      className="relative flex min-h-[92svh] scroll-mt-24 items-center overflow-hidden py-28 sm:py-36"
    >
      {showField && <FlowField />}

      <div aria-hidden className="radial-fade pointer-events-none absolute inset-0 opacity-40" />

      <div className={`relative z-10 ${CONTAINER}`}>
        <p className="label mb-8 text-dim">
          <span className="text-blue/70">Ch.</span>
          <span className="mx-1.5">07</span>
          <span className="mx-4 inline-block h-px w-10 bg-line-strong align-middle" />
          Contact
        </p>

        <RevealText
          as="h2"
          lines={["Let’s build", "something", "intelligent."]}
          accentFrom={3}
          amount={0.3}
          className="display text-[length:var(--text-display)] text-text"
        />

        <Reveal delay={0.12}>
          <p className="mt-8 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
            {site.availability}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 sm:mt-12">
            {CLOSERS.map((c) => (
              <li key={c} className="label text-muted">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-wrap gap-3 sm:mt-16">
            <ActionLink
              href={`mailto:${site.email}`}
              variant="solid"
              icon={<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email
              </span>
            </ActionLink>

            <ActionLink href={site.linkedin} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
              <span className="flex items-center gap-2">
                <LinkedinMark className="h-4 w-4" />
                LinkedIn
              </span>
            </ActionLink>

            <ActionLink href={site.github} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
              <span className="flex items-center gap-2">
                <GithubMark className="h-4 w-4" />
                GitHub
              </span>
            </ActionLink>

            <ActionLink href={site.medium} external icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
              <span className="flex items-center gap-2">
                <MediumMark className="h-4 w-4" />
                Writing
              </span>
            </ActionLink>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <Frame label="Email" caption="Paris" className="mt-12 inline-block border border-line px-6 py-4 sm:mt-16">
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-sm text-dim transition-colors duration-300 hover:text-blue"
            >
              {site.email}
            </a>
          </Frame>
        </Reveal>
      </div>
    </section>
  );
}
