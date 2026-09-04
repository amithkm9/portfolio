import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Nav from "@/components/nav/Nav";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Grain from "@/components/ui/Grain";
import PointerFX from "@/components/ui/PointerFX";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { site } from "@/lib/site";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const description =
  "M.S. student in Artificial Intelligence at CentraleSupélec, Paris. Building autonomous agents, multi-agent systems, and LLM infrastructure.";

export const metadata: Metadata = {
  title: `${site.name} — M.S. AI · CentraleSupélec`,
  description,
  keywords: [
    "Amith Reddy",
    "AI Engineer",
    "ML Engineer",
    "CentraleSupélec",
    "Paris",
    "AI Agents",
    "Multi-Agent Systems",
    "LLM",
    "LangGraph",
    "PyTorch",
    "MCP",
    "RAG",
  ],
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    title: `${site.name} — M.S. AI · CentraleSupélec, Paris`,
    description,
    type: "website",
    locale: "en_FR",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — M.S. AI · CentraleSupélec`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-ink text-text">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-text focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <PointerFX />
        <Grain />
        <Nav />
        {children}
      </body>
    </html>
  );
}
