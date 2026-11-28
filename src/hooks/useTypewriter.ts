import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

/** Types each phrase, holds it, deletes it, moves to the next. Reduced motion shows the first phrase still. */
export function useTypewriter(phrases: string[], { typeMs = 55, deleteMs = 28, holdMs = 1800 } = {}) {
    const reducedMotion = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [length, setLength] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const key = phrases.join("|");

    useEffect(() => {
        setIndex(0);
        setLength(0);
        setDeleting(false);
    }, [key]);

    useEffect(() => {
        if (reducedMotion || phrases.length === 0) return;
        const phrase = phrases[index % phrases.length];

        let delay = deleting ? deleteMs : typeMs;
        if (!deleting && length === phrase.length) delay = holdMs;
        if (deleting && length === 0) delay = 300;

        const timer = window.setTimeout(() => {
            if (!deleting && length === phrase.length) setDeleting(true);
            else if (deleting && length === 0) {
                setDeleting(false);
                setIndex((current) => (current + 1) % phrases.length);
            } else setLength((current) => current + (deleting ? -1 : 1));
        }, delay);

        return () => window.clearTimeout(timer);
    }, [deleteMs, deleting, holdMs, index, length, phrases, reducedMotion, typeMs]);

    if (reducedMotion) return phrases[0] ?? "";
    return (phrases[index % phrases.length] ?? "").slice(0, length);
}
