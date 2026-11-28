import type { PointerEvent } from "react";

/** Lets the card follow the pointer with its torch light (see .spotlight in index.css). */
export function trackSpotlight(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}
