"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { CONTAINER } from "@/components/ui/Section";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useActiveSection } from "@/lib/hooks";
import { sections, site } from "@/lib/site";

const NAV_IDS = sections.map((s) => s.id);
const LINKS = sections.filter((s) =>
  ["about", "experience", "work", "projects", "contact"].includes(s.id),
);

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
          className="flex shrink-0 items-center gap-3 text-text transition-colors duration-300 hover:text-blue"
          aria-label={site.name}
        >
          <span className="display text-[1.35rem] leading-none tracking-tight">{site.shortName}</span>
          <span className="hidden h-4 w-px bg-line sm:block" />
          <span className="label hidden text-dim sm:inline">
            {site.city} · {site.school}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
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

        <div className="flex items-center gap-3 lg:hidden">
          <span className="label text-dim">{activeEntry.index}</span>
          <span className="h-px w-5 bg-line-strong" />
          <span className="label text-text">{activeEntry.label}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="label hidden border border-line px-4 py-2.5 text-muted transition-colors duration-300 hover:border-line-strong hover:text-text lg:block"
          >
            Get in touch
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
