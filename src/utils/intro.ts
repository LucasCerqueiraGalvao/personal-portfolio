const STORAGE_KEY = "intro-played";

/** Seconds the pen takes to write the L, and when and how long the disc flickers on after it. */
export const WRITE_SECONDS = 1.35; // the length of the pencil take, so stroke and sound end together
export const FLICKER_DELAY = WRITE_SECONDS + 0.1;
export const FLICKER_SECONDS = 0.6;

/** The first-visit splash: null until asked, then whether it is still on screen. */
let playing: boolean | null = null;
const listeners = new Set<() => void>();

/** Plays once per browser session, and never for people who ask for less motion. */
function claim(): boolean {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
        if (sessionStorage.getItem(STORAGE_KEY)) return false;
        sessionStorage.setItem(STORAGE_KEY, "1");
        return true;
    } catch {
        return false;
    }
}

export function subscribeIntro(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function getIntro(): boolean {
    playing ??= claim();
    return playing;
}

/** The corner L asks for the drawing again (and, since that is a click, it can be heard this time). */
export function replayIntro() {
    if (playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    playing = true;
    listeners.forEach((listener) => listener());
}

export function finishIntro() {
    if (!playing) return;
    playing = false;
    listeners.forEach((listener) => listener());
}
