"use client";

import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "@/lib/theme";

/**
 * Theme switch.
 *
 * Both icons are always rendered and CSS picks the visible one off the root
 * `data-theme` attribute. That means no React state and no hydration
 * mismatch: the inline head script has already set the attribute before this
 * ever paints, so the correct icon is right on the first frame.
 */
export default function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle colour theme"
      className={`group relative grid h-9 w-9 shrink-0 place-items-center border border-line text-muted transition-colors duration-300 hover:border-line-strong hover:text-text ${className ?? ""}`}
    >
      <Sun className="col-start-1 row-start-1 h-4 w-4 scale-100 rotate-0 opacity-100 transition-[opacity,scale,rotate] duration-400 light:scale-50 light:rotate-90 light:opacity-0" />
      <Moon className="col-start-1 row-start-1 h-4 w-4 scale-50 -rotate-90 opacity-0 transition-[opacity,scale,rotate] duration-400 light:scale-100 light:rotate-0 light:opacity-100" />
    </button>
  );
}
