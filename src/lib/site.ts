/**
 * Single source of truth for every piece of copy, link and number on the page.
 * Edit here — nothing is hardcoded inside components.
 */

export const site = {
  name: "Amith Reddy",
  shortName: "A. Reddy",
  role: "M.S. student in AI",
  school: "CentraleSupélec",
  location: "Paris, France · Bangalore, India",
  city: "Paris",
  email: "amithkm9@gmail.com",
  github: "https://github.com/amithkm9",
  linkedin: "https://www.linkedin.com/in/amithreddy10/",
  medium: "https://medium.com/@amithkm9",
  resume: "/Amith_Reddy_CV.pdf",
  tagline:
    "Building AI systems inspired by cutting-edge research and engineered for real-world impact.",
  availability: "Based in Paris. Open to internships, research collaborations, and AI/ML roles in France.",
} as const;

export const sections = [
  { id: "hero", label: "Intro", index: "00" },
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "recognition", label: "Recognition", index: "05" },
  { id: "stack", label: "Stack", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/* ── Hero student dossier ─────────────────────────────────────────────── */

export const dossier = {
  stamp: "CentraleSupélec · Paris-Saclay",
  rows: [
    { key: "Name", value: "Amith Reddy" },
    { key: "School", value: "CentraleSupélec" },
    { key: "Programme", value: "M.S. Artificial Intelligence" },
    { key: "Cohort", value: "2026 – 2028" },
    { key: "Research", value: "Agents · LLMs · MAS" },
    { key: "City", value: "Paris" },
  ],
} as const;

/* ── About ────────────────────────────────────────────────────────────── */

export const aboutKeywords = [
  "Foundation Models",
  "Agentic AI",
  "Multi-Agent Systems",
  "Tool-Using Agents",
  "RAG",
  "Vision-Language",
  "PyTorch",
  "LangGraph",
  "MCP",
] as const;

export const education = [
  {
    degree: "M.S. Artificial Intelligence",
    school: "CentraleSupélec, France",
    years: "2026 – 2028",
    note: "Grande école · Paris-Saclay",
  },
  {
    degree: "B.E. Computer Science & Engineering",
    school: "Bangalore Institute of Technology",
    years: "2022 – 2026",
    note: "India",
  },
] as const;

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
  liveUrl: "https://github.com/amithkm9/LearnSign-next",
  repoUrl: "https://github.com/amithkm9/LearnSign-next",
} as const;

export const projects = [
  {
    name: "Agent Yoku",
    description:
      "Autonomous AI teammate that integrates Jira, GitHub, and Slack to provide contextual reasoning, persistent memory, and proactive engineering assistance across software development workflows.",
    stack: ["Python", "LangChain", "MCP", "FastAPI", "Redis"],
    badges: ["Agentic AI", "MCP"],
    repoUrl: "https://github.com/amithkm9/agent_yoku",
    loop: [
      { name: "JIRA / GH / SLACK", note: "Context ingest" },
      { name: "REASONING", note: "LangChain + MCP" },
      { name: "MEMORY", note: "Persistent state" },
      { name: "ASSIST", note: "Proactive output" },
    ],
  },
  {
    name: "VoiceOps",
    description:
      "Production-grade platform for enterprise voice agents, enabling secure, observable, and compliant deployment of conversational AI with real-time PII/PCI redaction, guardrails, and monitoring.",
    stack: ["Python", "FastAPI", "Redis", "Docker", "AWS"],
    badges: ["Voice AI", "Enterprise"],
    repoUrl: "https://github.com/amithkm9/voice_Agent",
    loop: [
      { name: "AUDIO", note: "Live voice stream" },
      { name: "REDACT", note: "PII / PCI filter" },
      { name: "AGENT", note: "Conversational core" },
      { name: "MONITOR", note: "Guardrails + logs" },
    ],
  },
] as const;

export const publications = [
  {
    short: "LearnSign: ISL Learning with LSTM + MediaPipe",
    title:
      "LearnSign: AI-Powered Indian Sign Language Learning Platform for children of ages 1 to 15 using LSTM and Mediapipe",
    venue: "IEEE ICSFT",
    kind: "Conference Paper",
    year: "2026",
    repoUrl: "https://github.com/amithkm9/ICSFT_Paperconference",
  },
] as const;

/* ── Recognition ──────────────────────────────────────────────────────── */

export const achievements = [
  { index: "01", org: "OpenAI Academy Hackathon", award: "1st Place" },
  { index: "02", org: "OpenAI Academy", award: "Selected Builder" },
  { index: "03", org: "Thales GenTech India Hackathon 2025", award: "Winner — Inclusive EdTech" },
  { index: "04", org: "Google Developers Club Hackathon 2025", award: "Winner" },
  { index: "05", org: "Bangalore Institute of Technology", award: "Department Top Honors" },
  { index: "06", org: "IEEE ICSFT Conference 2026", award: "Published Paper" },
] as const;

/* ── Stack ────────────────────────────────────────────────────────────── */

export const stackGroups = [
  {
    name: "AI / ML",
    accent: "violet",
    items: ["PyTorch", "TensorFlow", "OpenCV", "Scikit Learn", "MediaPipe", "Hugging Face"],
  },
  {
    name: "LLM & Agents",
    accent: "violet",
    items: ["LangChain", "LangGraph", "MCP", "RAG", "Knowledge Graph RAG"],
  },
  {
    name: "Engineering",
    accent: "cyan",
    items: ["Python", "TypeScript", "FastAPI", "Node.js", "Playwright"],
  },
  {
    name: "Infrastructure",
    accent: "blue",
    items: ["Docker", "Kubernetes", "AWS", "Redis", "PostgreSQL", "GitHub Actions"],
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
