import type { ProjectVisual } from "../content/types";

export type Box = { left: number; top: number; width: number; height: number };

/**
 * A project illustration flying from the card that was clicked to the hero of the project page.
 * The card side launches it, the page side lands it; VisualFlightLayer draws it in between.
 */
export type Flight = { id: number; slug: string; visual: ProjectVisual; from: Box; to: Box | null };

/** If the page never claims the flight (a redirect, a slow route), it fades out on its own. */
const ABANDON_MS = 1200;

let flight: Flight | null = null;
let nextId = 1;
let abandonTimer: number | undefined;
const listeners = new Set<() => void>();

function set(next: Flight | null) {
    flight = next;
    listeners.forEach((listener) => listener());
}

export function subscribeFlight(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export const getFlight = () => flight;

export function launchFlight(slug: string, visual: ProjectVisual, from: HTMLElement) {
    const rect = from.getBoundingClientRect();
    const id = nextId++;
    window.clearTimeout(abandonTimer);
    set({ id, slug, visual, from: { left: rect.left, top: rect.top, width: rect.width, height: rect.height }, to: null });
    abandonTimer = window.setTimeout(() => {
        if (flight?.id === id && !flight.to) set(null);
    }, ABANDON_MS);
}

/**
 * Where the element will rest once the page has entered: offsets ignore the transforms
 * of the page transition, so the illustration lands where the hero ends up, not where it starts.
 */
function restingBox(element: HTMLElement): Box {
    let left = 0;
    let top = 0;
    let node: HTMLElement | null = element;
    while (node) {
        left += node.offsetLeft;
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
    }
    return { left: left - window.scrollX, top: top - window.scrollY, width: element.offsetWidth, height: element.offsetHeight };
}

export function landFlight(slug: string, target: HTMLElement) {
    if (flight?.slug !== slug || flight.to) return;
    window.clearTimeout(abandonTimer);
    set({ ...flight, to: restingBox(target) });
}

export function endFlight(id: number) {
    if (flight?.id === id) set(null);
}

