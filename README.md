# portfolio

Personal site for **Amith Reddy** — M.S. student in Artificial Intelligence
at CentraleSupélec, Paris. Work on autonomous agents, multi-agent systems,
LLM infrastructure and the backend systems that run them.

Single page. Built with Next.js 16, TypeScript, Tailwind CSS v4, Motion and
a small amount of WebGL.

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
  lib/          content, shared pointer store, hooks, theme
  components/
    nav/        fixed nav with active-section indicator
    providers/  Lenis smooth scrolling
    sections/   hero → about → experience → work → projects
                → recognition → stack → leadership → contact → footer
    ui/         frames, reveals, counters, magnetic links, spotlight, grain
    visuals/    agent network (canvas 2D), contact aurora (WebGL), portrait
```

## Notes

- **All copy, links and metrics live in `src/lib/site.ts`.**
- Light default is warm cahier paper; dark is a Paris atelier night.
- Every animated component has a `prefers-reduced-motion` path.
