"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionLabel } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { accentRgb, accentVar, stackGroups, type StackAccent } from "@/lib/site";

/**
 * Stack as a scannable grouped list first.
 * The constellation is opt-in on large screens — recruiters get the list.
 */

/* Real dependencies, not decoration: what actually sits next to what. */
const LINKS: readonly (readonly [string, string])[] = [
  /* AI / ML ↔ Engineering */
  ["PyTorch", "Python"],
  ["PyTorch", "TensorFlow"],
  ["TensorFlow", "Python"],
  ["TensorFlow", "MediaPipe"],
  ["TensorFlow", "Hugging Face"],
  ["OpenCV", "Python"],
  ["OpenCV", "MediaPipe"],
  ["Scikit Learn", "Python"],
  ["MediaPipe", "Python"],
  ["Hugging Face", "Python"],
  ["Hugging Face", "PyTorch"],
  /* LLM & Agents ↔ Engineering */
  ["LangChain", "Python"],
  ["LangChain", "RAG"],
  ["LangChain", "LangGraph"],
  ["LangChain", "Hugging Face"],
  ["LangGraph", "Python"],
  ["MCP", "LangChain"],
  ["MCP", "FastAPI"],
  ["RAG", "Knowledge Graph RAG"],
  ["RAG", "FastAPI"],
  ["RAG", "PostgreSQL"],
  ["RAG", "Redis"],
  /* Engineering ↔ Infrastructure */
  ["Python", "FastAPI"],
  ["Python", "Docker"],
  ["TypeScript", "Node.js"],
  ["TypeScript", "Playwright"],
  ["FastAPI", "Docker"],
  ["FastAPI", "AWS"],
  ["FastAPI", "Redis"],
  ["FastAPI", "PostgreSQL"],
  ["Node.js", "Docker"],
  ["Playwright", "Node.js"],
  /* Infrastructure internal */
  ["AWS", "Docker"],
  ["AWS", "Kubernetes"],
  ["Docker", "Kubernetes"],
  ["Docker", "GitHub Actions"],
  ["Redis", "Docker"],
  ["PostgreSQL", "Docker"],
  ["PostgreSQL", "AWS"],
  ["GitHub Actions", "AWS"],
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
  const [showGraph, setShowGraph] = useState(false);

  const isLit = (name: string) =>
    active === null ? false : active === name || (neighbours.get(active)?.has(name) ?? false);
  const isDimmed = (name: string) => active !== null && !isLit(name);

  return (
    <Section id="stack">
      <SectionLabel index="06" title="Stack" />
      <h2 className="sr-only">Stack</h2>

      <Reveal delay={0.05}>
        <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-muted">
          Tools I actually use, grouped the way I assemble them. Click a name to see
          what it connects to.
        </p>
      </Reveal>

      {/* List first — this is what a recruiter can screenshot */}
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map((g) => (
          <Reveal key={g.name} amount={0.2}>
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="label" style={{ color: accentVar[g.accent] }}>
                  {g.name}
                </span>
                <span className="h-px flex-1" style={{ background: `rgba(${accentRgb[g.accent]}, 0.22)` }} />
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setActive((c) => (c === item ? null : item))}
                      className="border px-3 py-1.5 font-mono text-xs transition-colors duration-300"
                      style={{
                        borderColor: isLit(item) ? `rgba(${accentRgb[g.accent]}, 0.55)` : "var(--line)",
                        color: isLit(item) ? "var(--net-label-hot)" : "var(--net-label)",
                        background: isLit(item) ? `rgba(${accentRgb[g.accent]}, 0.1)` : "transparent",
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

      {/* Graph is extra, off until asked for */}
      <div className="mt-14 hidden lg:block">
        <button
          type="button"
          onClick={() => setShowGraph((v) => !v)}
          aria-expanded={showGraph}
          className="label text-dim transition-colors duration-300 hover:text-text"
        >
          {showGraph ? "Hide dependency graph" : "Show dependency graph"}
        </button>

        {showGraph && (
          <div className="relative mt-8" onPointerLeave={() => setActive(null)}>
            <div className="grid grid-cols-4">
              {stackGroups.map((g) => (
                <div key={g.name} className="text-center">
                  <span className="label" style={{ color: accentVar[g.accent] }}>
                    {g.name}
                  </span>
                  <span
                    className="mt-3 block h-px w-full"
                    style={{ background: `rgba(${accentRgb[g.accent]}, 0.22)` }}
                  />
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
                      vectorEffect="non-scaling-stroke"
                      stroke={lit ? accentVar[na.accent] : "var(--link-idle)"}
                      strokeWidth={lit ? 1.1 : 0.6}
                      style={{
                        opacity: lit ? 0.62 : active === null ? "var(--link-idle-opacity)" : 0.025,
                        transition: "opacity 350ms ease, stroke 350ms ease",
                      }}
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
                      background: isLit(n.name)
                        ? accentVar[n.accent]
                        : isDimmed(n.name)
                          ? "var(--node-off)"
                          : "var(--node-idle)",
                      boxShadow: isLit(n.name)
                        ? `0 0 18px rgba(${accentRgb[n.accent]}, var(--node-glow-a))`
                        : "none",
                    }}
                  />
                  <span
                    className="label mt-2.5 whitespace-nowrap transition-colors duration-300"
                    style={{
                      color: isLit(n.name)
                        ? "var(--net-label-hot)"
                        : isDimmed(n.name)
                          ? "var(--net-label-faint)"
                          : "var(--net-label)",
                    }}
                  >
                    {n.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
