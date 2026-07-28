"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Generic block reveal ─────────────────────────────────────────────── */

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  amount = 0.25,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  amount?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ── Word-by-word masked text reveal ──────────────────────────────────── */

const lineVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

const wordVariants: Variants = {
  // 130%, not 110%: the mask is padded to clear descenders, so the word has to
  // travel past that padding or its ascenders peek out before the reveal.
  hidden: { y: "130%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

/**
 * Splits `lines` into words and slides each up from behind a mask.
 *
 * `accentFrom` is the index of the first word — counted across every line —
 * that renders in the animated gradient. That is how "THINK & ACT." lights up
 * while the rest of the headline stays white.
 */
export function RevealText({
  lines,
  className,
  accentFrom,
  delay = 0,
  amount = 0.5,
  as: Tag = "h2",
}: {
  lines: string[];
  className?: string;
  accentFrom?: number;
  delay?: number;
  amount?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}) {
  const reduced = useReducedMotion();

  // Word indices run continuously across lines, so `accentFrom` can point at a
  // word regardless of which line it lands on.
  const split = lines.map((line) => line.split(" "));
  const indexed: { text: string; accent: boolean }[][] = [];
  let seen = 0;
  for (const words of split) {
    indexed.push(
      words.map((text, i) => ({
        text,
        accent: accentFrom !== undefined && seen + i >= accentFrom,
      })),
    );
    seen += words.length;
  }

  if (reduced) {
    return (
      <Tag className={className}>
        {indexed.map((words, li) => (
          <span key={li} className="block">
            {words.map((w, wi) => (
              <span key={wi} className={w.accent ? "text-gradient" : undefined}>
                {w.text}
                {wi < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {indexed.map((words, li) => (
        <motion.span
          key={li}
          className="block"
          variants={lineVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount }}
          transition={{ delayChildren: delay }}
        >
          {words.map((w, wi) => (
            <span
              key={wi}
              // The padding gives descenders room; the negative margin takes the
              // space back so line-height is unaffected. mr is the word gap —
              // an actual space character cannot survive the mask wrapper.
              className="-mb-[0.2em] mr-[0.26em] inline-block overflow-hidden pb-[0.2em] align-bottom"
            >
              <motion.span
                variants={wordVariants}
                className={`inline-block ${w.accent ? "text-gradient" : ""}`}
              >
                {w.text}
              </motion.span>
            </span>
          ))}
        </motion.span>
      ))}
    </Tag>
  );
}
