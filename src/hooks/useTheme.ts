import { useCallback, useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#0A0707", light: "#F7F3F1" };

function readTheme(): Theme {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** The attribute on <html> is the source of truth; index.html sets it before the first paint. */
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
}

export function applyTheme(theme: Theme) {
    if (theme === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Private mode or blocked storage: the choice just won't survive a reload.
    }
}

/**
 * Fades between themes. Browsers with view transitions cross-fade the whole page (canvas included);
 * the rest get a short colour transition on every element instead of an abrupt swap.
 */
function fadeTo(theme: Theme) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        applyTheme(theme);
        return;
    }

    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (doc.startViewTransition) {
        doc.startViewTransition(() => applyTheme(theme));
        return;
    }

    const root = document.documentElement;
    root.classList.add("theme-fading");
    applyTheme(theme);
    window.setTimeout(() => root.classList.remove("theme-fading"), 600);
}

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);
    const toggle = useCallback(() => fadeTo(readTheme() === "dark" ? "light" : "dark"), []);
    return { theme, toggle };
}
