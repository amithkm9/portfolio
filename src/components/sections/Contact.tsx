"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { GithubMark, LinkedinMark } from "@/components/ui/Brand";
import { ActionLink } from "@/components/ui/Button";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { CONTAINER } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { site } from "@/lib/site";

// WebGL is worth ~500KB — never on the initial bundle, never on the server,
// and never downloaded at all until the section is close to the viewport.
const FlowField = dynamic(() => import("@/components/visuals/FlowField"), { ssr: false });

const CLOSERS = ["AI Agents.", "LLMs.", "Computer Vision.", "Intelligent Products."];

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

      <div aria-hidden className="grid-bg radial-fade pointer-events-none absolute inset-0 opacity-50" />

      <div className={`relative z-10 ${CONTAINER}`}>
        <RevealText
          as="h2"
          lines={["LET’S BUILD", "SOMETHING", "INTELLIGENT."]}
          accentFrom={3}
          amount={0.3}
          className="display text-[length:var(--text-display)] text-white"
        />

        <Reveal delay={0.15}>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 sm:mt-14">
            {CLOSERS.map((c) => (
              <li key={c} className="label text-muted">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-12 flex flex-wrap gap-3 sm:mt-16">
            <ActionLink
              href={`mailto:${site.email}`}
              variant="solid"
              icon={<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Me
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
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href={`mailto:${site.email}`}
            className="mt-12 inline-block font-mono text-sm text-dim transition-colors duration-300 hover:text-cyan sm:mt-16"
          >
            {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
