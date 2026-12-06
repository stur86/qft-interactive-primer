/** Light/dark mode: resolves the setting and applies daisyUI's data-theme. */
import { useEffect, useSyncExternalStore } from "react";
import { useBook } from "./store";

const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function subscribeMedia(cb: () => void) {
  const m = media();
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** "light" | "dark" after resolving "system". */
export function useResolvedTheme(): "light" | "dark" {
  const setting = useBook((s) => s.theme);
  const systemDark = useSyncExternalStore(subscribeMedia, () => media().matches, () => false);
  return setting === "system" ? (systemDark ? "dark" : "light") : setting;
}

/** Mount once at the top: keeps <html data-theme> in sync. */
export function useApplyTheme() {
  const theme = useResolvedTheme();
  useEffect(() => {
    document.documentElement.dataset.theme = theme === "dark" ? "qft-dark" : "qft-light";
  }, [theme]);
  return theme;
}
