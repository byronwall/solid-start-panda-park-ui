import { createSignal } from "solid-js";
import { isServer } from "solid-js/web";

export type ThemePreference = "system" | "light" | "dark";

const STORAGE_KEY = "theme";

/**
 * Runs in <head> before the first paint, so a dark page never flashes light.
 * Puts `.dark` on <html> from the saved choice or the OS, and follows the OS
 * while the choice is "system".
 */
export const THEME_BOOT_SCRIPT = `(function(){var m=matchMedia("(prefers-color-scheme: dark)");var a=window.__applyTheme=function(){var p=null;try{p=localStorage.getItem("${STORAGE_KEY}")}catch(e){}document.documentElement.classList.toggle("dark",p==="dark"||(p!=="light"&&m.matches))};a();m.addEventListener("change",a)})();`;

declare global {
  interface Window {
    __applyTheme?: () => void;
  }
}

const [preference, setPreference] = createSignal<ThemePreference>("system");

/** The server and the first client render both read "system". */
export const themePreference = preference;

/** Call from onMount, so hydration sees the same value as the server. */
export const syncThemePreference = () => {
  if (isServer) return;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") setPreference(saved);
  } catch {
    // Storage is blocked: stay on "system".
  }
};

const ORDER: ThemePreference[] = ["system", "light", "dark"];

export const cycleThemePreference = () => {
  const next = ORDER[(ORDER.indexOf(preference()) + 1) % ORDER.length]!;
  setPreference(next);
  try {
    if (next === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage is blocked: the choice lasts until the page reloads.
  }
  window.__applyTheme?.();
};
