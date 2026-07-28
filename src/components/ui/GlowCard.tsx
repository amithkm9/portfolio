"use client";

import { useRef, type ReactNode } from "react";
import { useFinePointer } from "@/lib/hooks";

/**
 * Hairline panel whose border lights where the pointer is.
 *
 * Position is written straight to CSS custom properties on pointermove — no
 * React state, so hovering a grid of these costs no re-renders.
 */
export default function GlowCard({
  children,
  className,
  accent = "var(--rgb-violet)",
  bordered = true,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  /** Accent as an "r,g,b" triplet so it can be composed into rgba(). */
  accent?: string;
  /** Off when the card sits in a hairline grid that already draws the rules. */
  bordered?: boolean;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();

  const onMove = (e: React.PointerEvent) => {
    if (!fine || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      ref={ref as never}
      onPointerMove={onMove}
      className={`group relative isolate overflow-hidden transition-colors duration-500 ${
        bordered ? "border border-line bg-surface/40 hover:border-line-strong" : ""
      } ${className ?? ""}`}
      style={{ "--accent": accent } as React.CSSProperties}
    >
      {/* Border light: a radial mask riding the top of the panel */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), rgba(var(--accent),0.14), transparent 68%)",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(var(--accent),0.85) 45%, rgba(var(--accent),0.85) 55%, transparent)",
        }}
      />
      {children}
    </Tag>
  );
}
