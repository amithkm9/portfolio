"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, useReducedMotion } from "@/lib/hooks";
import { subscribePointer } from "@/lib/pointer";
import { readRgbVar, readThemeVars, subscribeTheme } from "@/lib/theme";

/**
 * The agent topology behind the hero: USER → AGENT → REASONING → TOOLS → ACTION,
 * with MEMORY, LLM, MCP, BROWSER and APIs hanging off the spine. Particles
 * travel the edges the way a request travels the real system.
 *
 * Canvas 2D rather than WebGL — ten labelled nodes need crisp text far more
 * than they need shaders, and this holds 60fps on a phone.
 */

/** Accent name, not a literal — the triplet comes from the active theme. */
type Accent = "cyan" | "violet" | "blue";

const CYAN: Accent = "cyan";
const VIOLET: Accent = "violet";
const BLUE: Accent = "blue";

/**
 * The canvas equivalent of a stylesheet lookup. Every colour here is read
 * from the same custom properties `globals.css` defines, so the network
 * re-themes without carrying a second palette in JavaScript.
 */
type Palette = {
  cyan: [number, number, number];
  violet: [number, number, number];
  blue: [number, number, number];
  edge: string;
  edgeSoft: string;
  label: string;
  labelDim: string;
  labelHot: string;
};

function readPalette(): Palette {
  const v = readThemeVars(["--net-edge", "--net-edge-soft", "--net-label", "--net-label-dim", "--net-label-hot"]);
  return {
    cyan: readRgbVar("--rgb-cyan"),
    violet: readRgbVar("--rgb-violet"),
    blue: readRgbVar("--rgb-blue"),
    edge: v["--net-edge"],
    edgeSoft: v["--net-edge-soft"],
    label: v["--net-label"],
    labelDim: v["--net-label-dim"],
    labelHot: v["--net-label-hot"],
  };
}

type NodeDef = {
  id: string;
  label: string;
  spine: boolean;
  accent: Accent;
  /** Wide-viewport position, normalised 0..1. */
  wide: [number, number];
  /** Tall-viewport position, normalised 0..1. */
  tall: [number, number];
  /** Where the caption sits relative to the marker. */
  anchor: "above" | "below";
  /** Parallax depth multiplier — spine sits "closer" and moves more. */
  depth: number;
};

const NODES: NodeDef[] = [
  { id: "user", label: "USER", spine: true, accent: CYAN, wide: [0.07, 0.52], tall: [0.5, 0.06], anchor: "below", depth: 1 },
  { id: "agent", label: "AGENT", spine: true, accent: VIOLET, wide: [0.28, 0.52], tall: [0.5, 0.28], anchor: "below", depth: 1 },
  { id: "reasoning", label: "REASONING", spine: true, accent: VIOLET, wide: [0.49, 0.52], tall: [0.5, 0.5], anchor: "below", depth: 1 },
  { id: "tools", label: "TOOLS", spine: true, accent: BLUE, wide: [0.7, 0.52], tall: [0.5, 0.72], anchor: "below", depth: 1 },
  { id: "action", label: "ACTION", spine: true, accent: CYAN, wide: [0.91, 0.52], tall: [0.5, 0.94], anchor: "below", depth: 1 },

  { id: "memory", label: "MEMORY", spine: false, accent: VIOLET, wide: [0.28, 0.19], tall: [0.84, 0.19], anchor: "above", depth: 0.55 },
  { id: "llm", label: "LLM", spine: false, accent: CYAN, wide: [0.49, 0.15], tall: [0.16, 0.41], anchor: "above", depth: 0.55 },
  { id: "apis", label: "APIs", spine: false, accent: BLUE, wide: [0.9, 0.2], tall: [0.84, 0.84], anchor: "above", depth: 0.55 },
  { id: "mcp", label: "MCP", spine: false, accent: BLUE, wide: [0.6, 0.85], tall: [0.16, 0.63], anchor: "below", depth: 0.55 },
  { id: "browser", label: "BROWSER", spine: false, accent: BLUE, wide: [0.79, 0.87], tall: [0.84, 0.63], anchor: "below", depth: 0.55 },
];

type EdgeDef = { from: string; to: string; spine: boolean; bow: number };

const EDGES: EdgeDef[] = [
  { from: "user", to: "agent", spine: true, bow: 0 },
  { from: "agent", to: "reasoning", spine: true, bow: 0 },
  { from: "reasoning", to: "tools", spine: true, bow: 0 },
  { from: "tools", to: "action", spine: true, bow: 0 },
  { from: "agent", to: "memory", spine: false, bow: 0.16 },
  { from: "reasoning", to: "llm", spine: false, bow: -0.14 },
  { from: "tools", to: "mcp", spine: false, bow: 0.15 },
  { from: "tools", to: "browser", spine: false, bow: -0.12 },
  { from: "tools", to: "apis", spine: false, bow: 0.13 },
];

type Particle = { edge: number; t: number; speed: number; size: number; back: boolean };

const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export default function AgentNetwork({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    let clock = 0;
    let running = true;

    // Parallax target vs. eased actual, so the network drifts rather than snaps.
    const aim = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const pointer = { x: -9999, y: -9999, active: false };

    let pal = readPalette();
    let monoFamily = "ui-monospace, monospace";
    const readFont = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim();
      if (v) monoFamily = `${v}, ui-monospace, monospace`;
    };
    readFont();
    void document.fonts.ready.then(readFont);

    const positions = new Map<string, { x: number; y: number; n: NodeDef }>();
    const particles: Particle[] = [];

    // All helpers below are arrow functions on purpose: TypeScript keeps the
    // `ctx` non-null narrowing inside closures, but drops it inside hoisted
    // function declarations.
    const seedParticles = () => {
      particles.length = 0;
      // Fewer particles on small canvases: the spine is what reads at that size.
      const perEdge = w < 600 ? 2 : w < 1000 ? 3 : 4;
      EDGES.forEach((edge, i) => {
        const count = edge.spine ? perEdge + 1 : perEdge;
        for (let k = 0; k < count; k++) {
          particles.push({
            edge: i,
            t: k / count + Math.random() * 0.06,
            speed: (edge.spine ? 0.16 : 0.11) + Math.random() * 0.07,
            size: edge.spine ? 2.1 : 1.5,
            back: !edge.spine && k % 2 === 1,
          });
        }
      });
    };

    const resize = () => {
      const size = fitCanvas(canvas, ctx);
      w = size.w;
      h = size.h;
      seedParticles();
    };

    /** Node positions for this frame, including parallax offset. */
    const layout = () => {
      const tall = h > w * 1.02;
      const padX = tall ? 0.16 : 0.055;
      const padY = tall ? 0.06 : 0.16;
      const innerW = w * (1 - padX * 2);
      const innerH = h * (1 - padY * 2);

      for (const n of NODES) {
        const [nx, ny] = tall ? n.tall : n.wide;
        positions.set(n.id, {
          x: w * padX + nx * innerW + eased.x * n.depth,
          y: h * padY + ny * innerH + eased.y * n.depth,
          n,
        });
      }
    };

    /** Quadratic bezier control point, offset perpendicular to the edge. */
    const control = (ax: number, ay: number, bx: number, by: number, bow: number) => {
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      const dx = bx - ax;
      const dy = by - ay;
      return { x: mx - dy * bow, y: my + dx * bow };
    };

    const pointAt = (e: EdgeDef, t: number) => {
      const a = positions.get(e.from)!;
      const b = positions.get(e.to)!;
      if (e.bow === 0) return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      const c = control(a.x, a.y, b.x, b.y, e.bow);
      const u = 1 - t;
      return {
        x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
        y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
      };
    };

    /** Index of the node the pointer is near, or null. */
    const hoveredId = (): string | null => {
      if (!pointer.active) return null;
      let best: string | null = null;
      let bestD = 46 * 46;
      for (const [id, p] of positions) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = dx * dx + dy * dy;
        if (d < bestD) {
          bestD = d;
          best = id;
        }
      }
      return best;
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;

      // Ease parallax toward the pointer target.
      eased.x += (aim.x - eased.x) * Math.min(dt * 3.2, 1);
      eased.y += (aim.y - eased.y) * Math.min(dt * 3.2, 1);

      layout();
      const hot = hoveredId();
      ctx.clearRect(0, 0, w, h);

      /* Edges — drawn twice: a wide soft pass, then a crisp core. */
      EDGES.forEach((e) => {
        const a = positions.get(e.from)!;
        const b = positions.get(e.to)!;
        const lit = hot === e.from || hot === e.to;
        const accent = pal[a.n.spine && b.n.spine ? BLUE : b.n.accent];

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        if (e.bow === 0) {
          ctx.lineTo(b.x, b.y);
        } else {
          const c = control(a.x, a.y, b.x, b.y, e.bow);
          ctx.quadraticCurveTo(c.x, c.y, b.x, b.y);
        }

        ctx.strokeStyle = rgba(accent, lit ? 0.14 : 0.05);
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.strokeStyle = lit ? rgba(accent, 0.72) : e.spine ? pal.edge : pal.edgeSoft;
        ctx.lineWidth = e.spine ? 1.1 : 0.85;
        ctx.stroke();
      });

      /* Particles */
      for (const p of particles) {
        const e = EDGES[p.edge];
        p.t += p.speed * dt;
        if (p.t > 1) p.t -= 1;

        const t = p.back ? 1 - p.t : p.t;
        const pos = pointAt(e, t);
        const a = positions.get(e.from)!;
        const b = positions.get(e.to)!;
        const accent = pal[a.n.spine && b.n.spine ? CYAN : b.n.accent];
        const lit = hot === e.from || hot === e.to;

        // Fade in and out at the endpoints so particles emerge from the nodes.
        const edgeFade = Math.min(1, Math.sin(Math.PI * p.t) * 2.4);
        const alpha = edgeFade * (lit ? 1 : 0.78);

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = rgba(accent, 0.1 * alpha);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = rgba(accent, 0.95 * alpha);
        ctx.fill();
      }

      /* Nodes and captions */
      for (const [id, p] of positions) {
        const n = p.n;
        const lit = hot === id;
        const r = n.spine ? 5.5 : 3.6;

        // Breathing halo, phase-shifted per node so they don't pulse in unison.
        const breathe = 0.5 + 0.5 * Math.sin(clock * 1.3 + p.x * 0.01);
        const halo = (n.spine ? 15 : 10) + breathe * 5 + (lit ? 12 : 0);

        const accent = pal[n.accent];
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, halo);
        g.addColorStop(0, rgba(accent, lit ? 0.5 : 0.26));
        g.addColorStop(1, rgba(accent, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, halo, 0, Math.PI * 2);
        ctx.fill();

        // Spine nodes are diamonds; branches are dots. Shape carries hierarchy.
        ctx.beginPath();
        if (n.spine) {
          ctx.moveTo(p.x, p.y - r);
          ctx.lineTo(p.x + r, p.y);
          ctx.lineTo(p.x, p.y + r);
          ctx.lineTo(p.x - r, p.y);
          ctx.closePath();
        } else {
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        }
        ctx.fillStyle = lit ? pal.labelHot : rgba(accent, 0.92);
        ctx.fill();

        if (lit) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 7, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(accent, 0.55);
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.font = `500 ${n.spine ? 10.5 : 9.5}px ${monoFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = n.anchor === "above" ? "bottom" : "top";
        ctx.letterSpacing = "1.4px";
        ctx.fillStyle = lit ? pal.labelHot : n.spine ? pal.label : pal.labelDim;
        ctx.fillText(n.label, p.x, p.y + (n.anchor === "above" ? -halo - 2 : halo + 2));
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    /* Static single frame for reduced motion: topology, no traffic. */
    const drawStatic = () => {
      layout();
      ctx.clearRect(0, 0, w, h);
      EDGES.forEach((e) => {
        const a = positions.get(e.from)!;
        const b = positions.get(e.to)!;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        if (e.bow === 0) ctx.lineTo(b.x, b.y);
        else {
          const c = control(a.x, a.y, b.x, b.y, e.bow);
          ctx.quadraticCurveTo(c.x, c.y, b.x, b.y);
        }
        ctx.strokeStyle = e.spine ? pal.edge : pal.edgeSoft;
        ctx.lineWidth = e.spine ? 1.1 : 0.85;
        ctx.stroke();
      });
      for (const [, p] of positions) {
        const n = p.n;
        const r = n.spine ? 5.5 : 3.6;
        ctx.beginPath();
        if (n.spine) {
          ctx.moveTo(p.x, p.y - r);
          ctx.lineTo(p.x + r, p.y);
          ctx.lineTo(p.x, p.y + r);
          ctx.lineTo(p.x - r, p.y);
          ctx.closePath();
        } else ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(pal[n.accent], 0.9);
        ctx.fill();
        ctx.font = `500 ${n.spine ? 10.5 : 9.5}px ${monoFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = n.anchor === "above" ? "bottom" : "top";
        ctx.letterSpacing = "1.4px";
        ctx.fillStyle = n.spine ? pal.label : pal.labelDim;
        ctx.fillText(n.label, p.x, p.y + (n.anchor === "above" ? -16 : 16));
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) drawStatic();
    });
    ro.observe(canvas);
    resize();

    if (reduced) {
      drawStatic();
      // Fonts land after first paint; redraw once so labels aren't fallback type.
      void document.fonts.ready.then(drawStatic);
      const unthemeStatic = subscribeTheme(() => {
        pal = readPalette();
        drawStatic();
      });
      return () => {
        ro.disconnect();
        unthemeStatic();
      };
    }

    // The animated path redraws every frame, so it only needs the new palette.
    const untheme = subscribeTheme(() => {
      pal = readPalette();
    });

    const unsubscribe = subscribePointer((s) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = s.x - rect.left;
      pointer.y = s.y - rect.top;
      pointer.active = s.active;
      // Deliberately small: the network should breathe with the mouse, not follow it.
      aim.x = s.active ? s.nx * 14 : 0;
      aim.y = s.active ? s.ny * 10 : 0;
    });

    // Don't burn frames while the hero is scrolled away or the tab is hidden.
    const setRunning = (next: boolean) => {
      if (next === running) return;
      running = next;
      if (next) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(raf);
      }
    };

    const io = new IntersectionObserver((entries) => setRunning(entries[0].isIntersecting && !document.hidden), {
      threshold: 0,
    });
    io.observe(canvas);

    const onVisibility = () => setRunning(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      unsubscribe();
      untheme();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <div className={className}>
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
      <p className="sr-only">
        Diagram of an AI agent pipeline: user input flows to an agent, which reasons, calls tools, and takes
        action. The agent draws on memory and an LLM; the tool layer connects to MCP servers, a browser and
        external APIs.
      </p>
    </div>
  );
}
