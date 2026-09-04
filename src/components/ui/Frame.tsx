import type { ReactNode } from "react";

/**
 * Cahier chrome: a cobalt spine like a bound research notebook, plus an
 * optional stamp on the top rule.
 */
export default function Frame({
  children,
  className,
  label,
  caption,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
  caption?: string;
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-blue" />
      {label && (
        <span className="label absolute -top-2.5 left-5 bg-ink px-2 text-dim">{label}</span>
      )}
      {children}
      {caption && (
        <span className="label absolute -bottom-2.5 right-4 bg-ink px-2 text-dim">{caption}</span>
      )}
    </div>
  );
}

/** A dossier row — French key, value in body. */
export function SpecRow({
  k,
  v,
  live,
}: {
  k: string;
  v: string;
  live?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-2.5 last:border-b-0">
      <span className="label shrink-0 text-dim">{k}</span>
      <span className="flex items-center gap-2 text-right text-[13px] text-text sm:text-sm">
        {live && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan text-cyan" />}
        {v}
      </span>
    </div>
  );
}
