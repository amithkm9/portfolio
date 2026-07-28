"use client";

import type { ReactNode } from "react";
import Magnetic from "./Magnetic";

type Variant = "solid" | "outline" | "ghost";

const base =
  "group relative inline-flex items-center gap-2.5 whitespace-nowrap px-5 py-3 text-sm font-medium transition-colors duration-300 sm:px-6";

const variants: Record<Variant, string> = {
  solid: "bg-text text-ink hover:bg-text/88",
  outline: "border border-line text-text hover:border-line-strong hover:bg-text/[0.045]",
  ghost: "text-muted hover:text-text",
};

/**
 * The site's one call-to-action. Magnetic on fine pointers, a plain link
 * everywhere else. External links get the rel pair; internal ones don't.
 */
export function ActionLink({
  href,
  children,
  variant = "outline",
  icon,
  external,
  magnetic = true,
  onClick,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  magnetic?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  const link = (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${className ?? ""}`}
    >
      {/* Glow that blooms from the left edge on hover — reads as the button
          waking up rather than a colour swap. */}
      {variant !== "ghost" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-400 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(90deg, rgba(var(--rgb-cyan),0.13), rgba(var(--rgb-violet),0.09) 45%, transparent 80%)",
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10 flex items-center">{icon}</span>}
    </a>
  );

  return magnetic ? <Magnetic strength={0.28}>{link}</Magnetic> : link;
}
