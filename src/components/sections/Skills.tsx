"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { accentHex, stackGroups, type StackAccent } from "@/lib/site";

/**
 * The stack as a graph, not a scorecard.
 *
 * Nodes are laid out in four columns — one per group — with a deterministic
 * horizontal jitter so the field reads as a constellation rather than a table.
 * Every real relationship between two technologies is an edge; the whole web
 * sits at low opacity until you touch a node, at which point that node's
 * neighbourhood lights up.
 */

/* Real dependencies, not decoration: what actually sits next to what. */
const LINKS: readonly (readonly [string, string])[] = [
  ["TensorFlow", "Python"],
  ["TensorFlow", "NumPy"],
  ["TensorFlow", "MediaPipe"],
  ["TensorFlow", "Hugging Face"],
  ["OpenCV", "Python"],
  ["OpenCV", "NumPy"],
  ["OpenCV", "MediaPipe"],
  ["LangChain", "Python"],
  ["LangChain", "RAG"],
  ["LangChain", "Hugging Face"],
  ["Hugging Face", "Python"],
  ["RAG", "Knowledge Graph RAG"],
  ["RAG", "MongoDB"],
  ["RAG", "FastAPI"],
  ["Knowledge Graph RAG", "MongoDB"],
  ["MediaPipe", "Python"],
  ["Python", "FastAPI"],
  ["Python", "NumPy"],
  ["Python", "Matplotlib"],
  ["Python", "Docker"],
  ["TypeScript", "JavaScript"],
  ["TypeScript", "Node.js"],
  ["TypeScript", "Firebase"],
  ["JavaScript", "Node.js"],
  ["FastAPI", "Docker"],
  ["FastAPI", "MongoDB"],
  ["FastAPI", "AWS"],
  ["Node.js", "Docker"],
  ["Node.js", "Firebase"],
  ["AWS", "Docker"],
  ["AWS", "Kubernetes"],
  ["AWS", "Linux"],
  ["Docker", "Kubernetes"],
  ["Docker", "CI/CD"],
  ["Docker", "Linux"],
  ["Kubernetes", "Linux"],
  ["CI/CD", "GitHub Actions"],
  ["GitHub Actions", "Linux"],
  ["MongoDB", "Firebase"],
  ["NumPy", "Matplotlib"],
];

/** Column x-centres, one per group, and a fixed jitter cycle within each. */
const COLUMN_X = [13, 37.5, 62.5, 87];
const JITTER = [-4.5, 3.5, -2.5, 5, -5.5, 2.5, -3.5];
const Y_TOP = 16;
const Y_BOTTOM = 92;

type Node = {
  name: string;
  group: string;
  accent: StackAccent;
  x: number;
  y: number;
};

function buildNodes(): Node[] {
  return stackGroups.flatMap((group, gi) =>
    group.items.map((name, i) => {
      // Spread the group evenly down the column.
      const y = Y_TOP + ((Y_BOTTOM - Y_TOP) * i) / (group.items.length - 1);
      return {
        name,
        group: group.name,
        accent: group.accent,
        x: COLUMN_X[gi] + JITTER[i % JITTER.length],
        y,
      };
    }),
  );
}

export default function Skills() {
  const reduced = useReducedMotion();
  const nodes = useMemo(() => buildNodes(), []);
  const byName = useMemo(() => new Map(nodes.map((n) => [n.name, n])), [nodes]);

  const neighbours = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const n of nodes) map.set(n.name, new Set());
    for (const [a, b] of LINKS) {
      map.get(a)?.add(b);
      map.get(b)?.add(a);
    }
    return map;
  }, [nodes]);

  const [active, setActive] = useState<string | null>(null);

  const isLit = (name: string) =>
    active === null ? false : active === name || (neighbours.get(active)?.has(name) ?? false);
  const isDimmed = (name: string) => active !== null && !isLit(name);

  return (
    <Section id="stack">
      <SectionLabel index="05" title="Stack" />
      <h2 className="sr-only">Stack</h2>

      <Reveal delay={0.05}>
        <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-muted">
          Hover a technology to see what it actually connects to. The edges are real
          dependencies — the shape of how these pieces get assembled.
        </p>
      </Reveal>

      {/* ── Constellation (lg and up) ─────────────────────────────────── */}
      <div
        className="relative mt-14 hidden lg:block"
        onPointerLeave={() => setActive(null)}
      >
        {/* Group headers */}
        <div className="grid grid-cols-4">
          {stackGroups.map((g) => (
            <div key={g.name} className="text-center">
              <span
                className="label"
                style={{ color: accentHex[g.accent] }}
              >
                {g.name}
              </span>
              <span className="mt-3 block h-px w-full" style={{ background: `${accentHex[g.accent]}26` }} />
            </div>
          ))}
        </div>

        <div className="relative mt-10 aspect-[16/9]">
          <svg
            aria-hidden
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {LINKS.map(([a, b]) => {
              const na = byName.get(a);
              const nb = byName.get(b);
              if (!na || !nb) return null;
              const lit = active !== null && (active === a || active === b);
              return (
                <line
                  key={`${a}|${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  // Non-scaling stroke keeps hairlines hairline under the
                  // non-uniform viewBox scaling.
                  vectorEffect="non-scaling-stroke"
                  stroke={lit ? accentHex[na.accent] : "#ffffff"}
                  strokeWidth={lit ? 1.1 : 0.6}
                  opacity={lit ? 0.62 : active === null ? 0.07 : 0.025}
                  style={{ transition: "opacity 350ms ease, stroke 350ms ease" }}
                />
              );
            })}
          </svg>

          {nodes.map((n, i) => (
            <motion.button
              key={n.name}
              type="button"
              initial={reduced ? undefined : { opacity: 0, scale: 0.7 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.02 * i, ease: [0.16, 1, 0.3, 1] }}
              onPointerEnter={() => setActive(n.name)}
              onFocus={() => setActive(n.name)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((c) => (c === n.name ? null : n.name))}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              className="absolute flex -translate-x-1/2 -translate-y-[5px] flex-col items-center"
            >
              <span
                className="block h-2.5 w-2.5 rotate-45 transition-all duration-300"
                style={{
                  background: isLit(n.name) ? accentHex[n.accent] : isDimmed(n.name) ? "#2b2b33" : "#4a4a55",
                  boxShadow: isLit(n.name) ? `0 0 18px ${accentHex[n.accent]}` : "none",
                }}
              />
              <span
                className="label mt-2.5 whitespace-nowrap transition-colors duration-300"
                style={{
                  color: isLit(n.name)
                    ? "#ffffff"
                    : isDimmed(n.name)
                      ? "rgba(255,255,255,0.22)"
                      : "rgba(255,255,255,0.55)",
                }}
              >
                {n.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Grouped list (below lg) ───────────────────────────────────── */}
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:hidden">
        {stackGroups.map((g) => (
          <Reveal key={g.name} amount={0.2}>
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="label" style={{ color: accentHex[g.accent] }}>
                  {g.name}
                </span>
                <span className="h-px flex-1" style={{ background: `${accentHex[g.accent]}26` }} />
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActive((c) => (c === item ? null : item))}
                      className="border px-3 py-1.5 font-mono text-xs transition-colors duration-300"
                      style={{
                        borderColor: isLit(item) ? `${accentHex[g.accent]}80` : "rgba(255,255,255,0.07)",
                        color: isLit(item) ? "#ffffff" : "rgba(255,255,255,0.55)",
                        background: isLit(item) ? `${accentHex[g.accent]}14` : "transparent",
                      }}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
