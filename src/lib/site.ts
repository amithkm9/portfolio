/**
 * Single source of truth for every piece of copy, link and number on the page.
 * Edit here — nothing is hardcoded inside components.
 */

export const site = {
  name: "Amith K M",
  role: "AI Engineer",
  location: "Bangalore, India",
  email: "amithkm9@gmail.com",
  github: "https://github.com/amithkm9",
  linkedin: "https://www.linkedin.com/in/amithreddy10/",
  resume: "/Amith_KM_CV.pdf",
  tagline:
    "AI Engineer building autonomous agents, multimodal AI systems, computer vision products, and production AI infrastructure.",
} as const;

export const sections = [
  { id: "hero", label: "Intro", index: "00" },
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "recognition", label: "Recognition", index: "04" },
  { id: "stack", label: "Stack", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/* ── Terminal ─────────────────────────────────────────────────────────── */

export const terminalLines = [
  { cmd: "whoami", out: "Amith K M" },
  { cmd: "role", out: "AI Engineer" },
  { cmd: "building", out: "Autonomous Agents + Intelligent Systems" },
  { cmd: "stack", out: "Python · TypeScript · FastAPI · AWS · Docker" },
] as const;

/* ── About ────────────────────────────────────────────────────────────── */

export const aboutKeywords = [
  "AI Agents",
  "LLMs",
  "MCP",
  "RAG",
  "Computer Vision",
  "Agent Memory",
  "FastAPI",
  "AWS",
  "Docker",
  "TypeScript",
] as const;

export const education = {
  degree: "B.E. Computer Science & Engineering",
  school: "Bangalore Institute of Technology",
  years: "2022 – 2026",
} as const;

/* ── Experience ───────────────────────────────────────────────────────── */

export const experience = {
  company: "ASATO AI",
  title: "AI Engineer Intern",
  period: "Oct 2025 – Apr 2026",
  summary:
    "Took a browser-driving agent from demo-grade to production-grade — raising task accuracy, collapsing time-to-first-token, and building the memory, tooling and API surface the agent runs on.",
  metrics: [
    {
      value: "80% → 96%+",
      label: "Agent Accuracy",
      note: "Reliability of end-to-end task completion after reasoning-loop and tool-schema rework.",
    },
    {
      value: "3–5 min → ~45 sec",
      label: "TTFT Optimization",
      note: "Time to first token cut ~5× through caching, prefetching and prompt restructuring.",
    },
    {
      value: "30+",
      label: "E2E Agent Scenarios",
      note: "Scripted end-to-end runs that catch regressions before they reach production.",
    },
    { value: "50+", label: "API Tests", note: "Contract and integration coverage across the backend surface." },
    { value: "10+", label: "Secure APIs", note: "Authenticated, rate-limited endpoints serving the agent runtime." },
  ],
  areas: [
    {
      name: "Browser-Use Agents",
      detail: "Agents that read a live DOM, plan a route through it, and act — click, type, navigate, verify.",
    },
    {
      name: "Agent Memory Systems",
      detail: "Short-term scratchpads and long-term retrieval so an agent carries context across a session.",
    },
    {
      name: "MCP / FastMCP",
      detail: "Model Context Protocol servers exposing internal tools to any MCP-capable model.",
    },
    {
      name: "FastAPI",
      detail: "Async Python services behind the agent runtime — typed, validated, streaming-first.",
    },
    {
      name: "TypeScript",
      detail: "End-to-end typed client and orchestration code, sharing schemas with the Python layer.",
    },
    { name: "Docker", detail: "Reproducible images for agent workers, browser runtimes and the API tier." },
    {
      name: "Caching",
      detail: "Prompt-prefix and response caching — the single biggest lever on both cost and latency.",
    },
    { name: "Backend APIs", detail: "Auth, rate limiting, observability and clean contracts for every agent tool." },
  ],
} as const;

/* ── Featured work ────────────────────────────────────────────────────── */

export const featured = {
  name: "LEARNSIGN",
  subtitle: "AI-powered real-time Indian Sign Language learning platform.",
  description:
    "A camera, a hand, and a model that answers in under a tenth of a second. LearnSign turns webcam video into landmarks, landmarks into gestures, and gestures into a tutor that corrects you as you sign.",
  badges: ["OpenAI Academy Builder", "Hackathon Winner"],
  pipeline: [
    { name: "CAMERA", note: "Webcam stream, 30 FPS" },
    { name: "MEDIAPIPE", note: "Hand + pose graph" },
    { name: "LANDMARKS", note: "21 keypoints / hand" },
    { name: "LSTM", note: "Temporal classifier" },
    { name: "GESTURE", note: "350+ class softmax" },
    { name: "AI TUTOR", note: "GPT-4 feedback loop" },
  ],
  metrics: [
    { value: 350, prefix: "", suffix: "+", label: "Sign Classes" },
    { value: 95, prefix: "", suffix: "%+", label: "Model Accuracy" },
    { value: 30, prefix: "", suffix: "+ FPS", label: "Hand Tracking" },
    { value: 100, prefix: "~", suffix: "ms", label: "Inference" },
    { value: 50, prefix: "", suffix: "+", label: "Interactive Lessons" },
    { value: 4, prefix: "", suffix: "", label: "Languages" },
  ],
  stack: [
    "TensorFlow",
    "Keras",
    "MediaPipe",
    "GPT-4",
    "FastAPI",
    "TypeScript",
    "MongoDB",
    "AWS",
    "Docker",
  ],
  // No deployed demo yet — both buttons point at the repo. Swap `liveUrl` for
  // the hosted URL when there is one.
  liveUrl: "https://github.com/amithkm9/learnsign-next",
  repoUrl: "https://github.com/amithkm9/learnsign-next",
} as const;

/* ── Recognition ──────────────────────────────────────────────────────── */

export const achievements = [
  { index: "01", org: "OpenAI Academy Hackathon", award: "1st Place" },
  { index: "02", org: "OpenAI Academy", award: "Selected Builder" },
  { index: "03", org: "Google Developers Club Hackathon 2025", award: "Winner" },
  { index: "04", org: "Bangalore Institute of Technology", award: "Department Top Honors" },
] as const;

/* ── Stack ────────────────────────────────────────────────────────────── */

export const stackGroups = [
  {
    name: "AI / ML",
    accent: "violet",
    items: ["TensorFlow", "OpenCV", "LangChain", "Hugging Face", "RAG", "Knowledge Graph RAG", "MediaPipe"],
  },
  {
    name: "Engineering",
    accent: "cyan",
    items: ["Python", "TypeScript", "JavaScript", "FastAPI", "Node.js"],
  },
  {
    name: "Infrastructure",
    accent: "blue",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Linux"],
  },
  {
    name: "Data",
    accent: "cyan",
    items: ["MongoDB", "Firebase", "NumPy", "Matplotlib"],
  },
] as const;

export type StackAccent = (typeof stackGroups)[number]["accent"];

/* ── Leadership ───────────────────────────────────────────────────────── */

export const leadership = {
  title: "NCC Captain — Indian Air Force",
  count: 45,
  unit: "3 KAR Air Squadron",
  detail:
    "Led 45 cadets in the 3 KAR Air Squadron and represented the unit at national-level NCC camps — drill, discipline and the habit of owning an outcome for a group larger than yourself.",
} as const;

/* ── Accent lookup ────────────────────────────────────────────────────── */

/**
 * Accents resolve through CSS variables rather than literals so they follow
 * the active theme. `accentRgb` yields a bare triplet for anything that needs
 * to compose its own alpha, e.g. `rgba(${accentRgb.violet}, 0.2)`.
 */
export const accentVar = {
  blue: "var(--accent-blue)",
  violet: "var(--accent-violet)",
  cyan: "var(--accent-cyan)",
} as const;

export const accentRgb = {
  blue: "var(--rgb-blue)",
  violet: "var(--rgb-violet)",
  cyan: "var(--rgb-cyan)",
} as const;
