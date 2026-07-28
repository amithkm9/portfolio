"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { CONTAINER } from "@/components/ui/Section";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useActiveSection } from "@/lib/hooks";
import { sections, site } from "@/lib/site";

const NAV_IDS = sections.map((s) => s.id);
const LINKS = sections.filter((s) => s.id !== "hero");

export default function Nav() {
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);
  const active = useActiveSection(NAV_IDS, "hero");

  useMotionValueEvent(scrollY, "change", (v) => setCondensed(v > 40));

  const activeEntry = sections.find((s) => s.id === active) ?? sections[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[75] transition-colors duration-500 ${
        condensed ? "border-b border-line bg-ink/72 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className={`${CONTAINER} flex h-16 items-center justify-between gap-6 sm:h-20`}>
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("hero");
          }}
          className="label shrink-0 text-text transition-colors duration-300 hover:text-cyan"
        >
          {site.name}
        </a>

        {/* Desktop: full section list with a sliding active pill */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id} className="relative">
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(s.id);
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={`label relative z-10 block px-3.5 py-2 transition-colors duration-300 ${
                    isActive ? "text-text" : "text-dim hover:text-muted"
                  }`}
                >
                  {s.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 border border-line-strong bg-text/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile: the section index doubles as the position indicator */}
        <div className="flex items-center gap-3 md:hidden">
          <span className="label text-dim">{activeEntry.index}</span>
          <span className="h-px w-5 bg-line-strong" />
          <span className="label text-text">{activeEntry.label}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="label hidden border border-line px-4 py-2.5 text-muted transition-colors duration-300 hover:border-line-strong hover:text-text md:block"
          >
            Get in touch
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
