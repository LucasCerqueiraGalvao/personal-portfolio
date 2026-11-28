import type { Variants } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Cards and blocks rise into place when they enter the viewport. */
export const riseIn: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

export const stagger = (step = 0.06, delay = 0): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: delay } },
});
