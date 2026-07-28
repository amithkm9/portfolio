"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import { CONTAINER } from "@/components/ui/Section";
import { useReducedMotion } from "@/lib/hooks";
import { terminalLines } from "@/lib/site";

/** Flattened script: type the commands, print the answers. */
type Token = { kind: "cmd" | "out"; text: string };

const SCRIPT: Token[] = terminalLines.flatMap((l) => [
  { kind: "cmd" as const, text: l.cmd },
  { kind: "out" as const, text: l.out },
]);

const TYPE_MS = 42;
const AFTER_CMD_MS = 280;
const AFTER_OUT_MS = 420;

export default function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduced = useReducedMotion();

  // How many tokens are fully done, plus how much of the current one is typed.
  const [typedTokens, setDone] = useState(0);
  const [typed, setTyped] = useState(0);

  // Reduced motion skips the animation entirely — the transcript is derived,
  // not set from an effect, so there is no extra render pass.
  const done = reduced ? SCRIPT.length : typedTokens;

  useEffect(() => {
    if (!inView || reduced) return;

    let timer: ReturnType<typeof setTimeout>;
    let step = 0;
    let chars = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled || step >= SCRIPT.length) return;
      const token = SCRIPT[step];

      if (token.kind === "out") {
        // Output appears at once — shells don't type their answers back.
        setDone(step + 1);
        step += 1;
        chars = 0;
        setTyped(0);
        timer = setTimeout(tick, AFTER_OUT_MS);
        return;
      }

      if (chars < token.text.length) {
        chars += 1;
        setTyped(chars);
        timer = setTimeout(tick, TYPE_MS);
      } else {
        setDone(step + 1);
        step += 1;
        chars = 0;
        setTyped(0);
        timer = setTimeout(tick, AFTER_CMD_MS);
      }
    };

    timer = setTimeout(tick, 380);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [inView, reduced]);

  const current = done < SCRIPT.length ? SCRIPT[done] : null;
  const finished = done >= SCRIPT.length;

  return (
    <div className={`relative ${CONTAINER} pb-8 sm:pb-16`}>
      <Reveal>
        <div
          ref={ref}
          className="relative mx-auto max-w-2xl border border-line bg-graphite/80 backdrop-blur-[2px]"
        >
          {/* Chrome */}
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--terminal-dot)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--terminal-dot)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--terminal-dot)]" />
            <span className="label ml-2 truncate text-dim">amith@portfolio — zsh</span>
          </div>

          <div className="min-h-[236px] p-4 font-mono text-[13px] leading-[1.9] sm:p-6 sm:text-sm">
            {SCRIPT.slice(0, done).map((t, i) => (
              <Line key={i} token={t} />
            ))}

            {current && (
              <p className="text-text">
                <span className="mr-2 select-none text-cyan">$</span>
                {current.kind === "cmd" ? current.text.slice(0, typed) : ""}
                <Caret />
              </p>
            )}

            {finished && (
              <p className="text-text">
                <span className="mr-2 select-none text-cyan">$</span>
                <Caret />
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Line({ token }: { token: Token }) {
  if (token.kind === "cmd") {
    return (
      <p className="text-text">
        <span className="mr-2 select-none text-cyan">$</span>
        {token.text}
      </p>
    );
  }
  return (
    <p className="pb-1 text-muted">
      <span className="mr-2 select-none text-violet">{">"}</span>
      <span className="text-text/85">{token.text}</span>
    </p>
  );
}

function Caret() {
  return <span className="caret ml-px inline-block h-[1.05em] w-[7px] translate-y-[0.18em] bg-cyan/90" />;
}
