# portfolio

Personal site for **Amith K M** — AI Engineer working on autonomous agents, LLM
infrastructure, computer vision and the backend systems that run them.

Single page, dark, motion-heavy. Built with Next.js 16, TypeScript,
Tailwind CSS v4, Motion and a small amount of WebGL.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Layout

```
src/
  app/          layout, page, design tokens
  lib/          content, shared pointer store, hooks
  components/
    nav/        fixed nav with active-section indicator
    providers/  Lenis smooth scrolling
    sections/   hero → terminal → about → experience → work → recognition
                → stack → leadership → contact → footer
    ui/         reveals, counters, magnetic links, cursor, grain
    visuals/    agent network (canvas 2D), contact aurora (WebGL)
```

## Notes

- **All copy, links and metrics live in `src/lib/site.ts`.** Nothing is
  hardcoded inside a component.
- The hero agent network is canvas 2D, not WebGL — ten labelled nodes need
  crisp text more than they need shaders. It pauses when off-screen or when
  the tab is hidden.
- The only WebGL is the shader behind the contact section, lazy-loaded with
  `next/dynamic` so Three.js never touches the initial bundle.
- One `pointermove` listener serves the cursor, spotlight, agent network and
  shader, via `src/lib/pointer.ts`.
- Every animated component has a `prefers-reduced-motion` path that keeps the
  content visible and legible.
