"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import portrait from "@/assets/amith.jpg";
import { useReducedMotion } from "@/lib/hooks";
import { site } from "@/lib/site";

/**
 * The one photograph on the page.
 *
 * The source is a high-key shot — blown-out bokeh, near-white background —
 * which would read as a bright rectangle stapled onto a black page. So the
 * edges are dissolved with a radial mask instead of framed, the whites are
 * pulled down and cooled toward the page's blue/violet, and only the corner
 * brackets stay hard. Colour and contrast come back on hover.
 */
export default function Portrait() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Drifts against the scroll just enough to separate it from the text column.
  const y = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <figure ref={ref} className="group relative max-w-[300px] sm:max-w-[360px] lg:max-w-none">
      <motion.div className="relative" style={reduced ? undefined : { y }}>
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src={portrait}
            alt={`${site.name}, ${site.role}`}
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 360px, 300px"
            placeholder="blur"
            priority={false}
            // Tailwind v4 emits `scale-*` as the standalone `scale` property,
            // not `transform` — transitioning `transform` here would snap.
            className="scale-[1.02] object-cover object-[50%_38%] saturate-[0.78] contrast-[1.06] brightness-[0.88] transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-hover:saturate-100 group-hover:brightness-100 light:saturate-[0.95] light:brightness-100 light:contrast-100"
          />

          {/* Cools the blown-out background toward the page accents */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-45 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-20 light:opacity-15 light:group-hover:opacity-5"
            style={{
              background:
                "linear-gradient(150deg, var(--accent-blue) 0%, var(--accent-violet) 55%, var(--accent-cyan) 100%)",
            }}
          />

          {/* Sinks the bottom of the frame into the section background */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, var(--surface-0) 2%, color-mix(in srgb, var(--surface-0) 35%, transparent) 26%, transparent 62%)",
            }}
          />
        </div>

        {/* The dissolve. Applied to a covering layer rather than the image so
            the mask can't fight `object-fit` inside the fill container. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: "var(--surface-0)",
            WebkitMaskImage:
              "radial-gradient(ellipse 76% 72% at 50% 44%, transparent 42%, #000 92%)",
            maskImage: "radial-gradient(ellipse 76% 72% at 50% 44%, transparent 42%, #000 92%)",
          }}
        />

        {/* Corner brackets — the only hard edges left */}
        <span aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute top-0 left-0 h-6 w-6 border-t border-l border-line-strong" />
          <span className="absolute top-0 right-0 h-6 w-6 border-t border-r border-line-strong" />
          <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-line-strong" />
          <span className="absolute right-0 bottom-0 h-6 w-6 border-r border-b border-line-strong" />
        </span>
      </motion.div>

      <figcaption className="mt-5 flex items-center gap-2.5">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan text-cyan" />
        <span className="label text-dim">
          {site.name} · {site.location}
        </span>
      </figcaption>
    </figure>
  );
}
