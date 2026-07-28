import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

const description =
  "AI Engineer building autonomous agents, LLM infrastructure, computer vision products and the backend systems that run them. Based in Bangalore, India.";

export const metadata: Metadata = {
  title: `${site.name} — AI Engineer`,
  description,
  keywords: [
    "AI Engineer",
    "AI Agents",
    "LLM",
    "Computer Vision",
    "MCP",
    "RAG",
    "FastAPI",
    "Bangalore",
    site.name,
  ],
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    title: `${site.name} — AI Engineer`,
    description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title: `${site.name} — AI Engineer`, description },
};

export const viewport: Viewport = {
  // Single value, not a prefers-color-scheme pair: the theme is chosen by the
  // stored preference, not the OS, so the init script rewrites this tag to
  // match whichever theme it applied.
  themeColor: "#fbfaf8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      // Matches what themeInitScript writes, so the server markup and the
      // pre-paint script agree for the default case.
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        {/* Must run before first paint, or a visitor who chose dark last time
            gets a frame of light. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-ink text-text">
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
