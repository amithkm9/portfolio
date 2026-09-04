export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "amithkm-theme";

export const DEFAULT_THEME: Theme = "light";

/** Browser chrome tint per theme — kept in step with `--surface-0`. */
const THEME_COLOR: Record<Theme, string> = { light: "#f4efe4", dark: "#12100e" };

/**
 * Runs before first paint, inlined into <head>. Sets the attribute the CSS
 * keys off, so a visitor who chose dark last time never sees a light flash.
 *
 * Light is the default and system preference is deliberately ignored — only
 * an explicit choice is remembered, and the toggle sits in the nav.
 */
export const themeInitScript = `
(function(){
  var d = ${JSON.stringify(DEFAULT_THEME)};
  var t = d;
  try {
    var s = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (s === "light" || s === "dark") t = s;
  } catch (e) {}
  document.documentElement.dataset.theme = t;
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", t === "dark" ? ${JSON.stringify(THEME_COLOR.dark)} : ${JSON.stringify(THEME_COLOR.light)});
})();
`;

const listeners = new Set<(theme: Theme) => void>();

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  // Mobile browser chrome is painted from this tag, not from the page, so it
  // has to be updated by hand or the address bar keeps the old theme's colour.
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or blocked storage: the theme still applies for this visit.
  }
  for (const fn of listeners) fn(theme);
}

export function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

/** Notifies on toggle. Used by the canvases, which re-read their palette. */
export function subscribeTheme(fn: (theme: Theme) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Reads themed CSS variables off the document root.
 *
 * This is what keeps `globals.css` the single source of truth for colour:
 * the canvas asks the stylesheet what the current theme's edge colour is
 * rather than carrying a duplicate palette in JavaScript.
 */
export function readThemeVars<K extends string>(names: readonly K[]): Record<K, string> {
  const styles = getComputedStyle(document.documentElement);
  const out = {} as Record<K, string>;
  for (const name of names) out[name] = styles.getPropertyValue(name).trim();
  return out;
}

/** Parses an "r, g, b" custom property into a numeric triplet. */
export function readRgbVar(name: string): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(",").map((v) => Number(v.trim()));
  return parts.length === 3 && parts.every((n) => Number.isFinite(n))
    ? [parts[0], parts[1], parts[2]]
    : [255, 255, 255];
}
