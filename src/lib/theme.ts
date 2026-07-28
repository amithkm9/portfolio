export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "amithkm-theme";

/**
 * Runs before first paint, inlined into <head>. Sets the attribute the CSS
 * keys off so a returning light-mode visitor never sees a dark flash.
 *
 * Dark is the default and system preference is deliberately ignored: this is
 * a designed dark experience, and the toggle sits in the nav. Only an explicit
 * choice is remembered.
 */
export const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    document.documentElement.dataset.theme = t === "light" ? "light" : "dark";
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

const listeners = new Set<(theme: Theme) => void>();

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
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
