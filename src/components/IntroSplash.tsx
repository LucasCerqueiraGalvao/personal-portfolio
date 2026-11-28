import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useIntro } from "../hooks/useIntro";
import { finishIntro, FLICKER_DELAY, WRITE_SECONDS } from "../utils/intro";
import { writeSignature } from "../utils/sound";
import { Monogram } from "./ui/Monogram";

/** The pen writes the L (1.9 s), the disc flickers on (until ~2.6 s), a short hold, then the site. */
const HOLD_MS = 3000;

/**
 * First visit of the session: the signature is drawn large in the middle of a dark screen,
 * then the screen fades away into the page. A click or a key skips it.
 */
function IntroSplash() {
    const playing = useIntro();

    useEffect(() => {
        if (!playing) return;
        const stopSound = writeSignature(WRITE_SECONDS, FLICKER_DELAY);
        const timer = window.setTimeout(finishIntro, HOLD_MS);
        window.addEventListener("keydown", finishIntro);
        document.documentElement.style.overflow = "hidden";
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("keydown", finishIntro);
            document.documentElement.style.overflow = "";
            stopSound();
        };
    }, [playing]);

    return (
        <AnimatePresence>
            {playing && (
                <motion.div
                    aria-hidden="true"
                    className="fixed inset-0 z-[70] flex cursor-pointer select-none items-center justify-center bg-ink"
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } }}
                    onClick={finishIntro}
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(var(--glow-rgb)/var(--glow-bg))_0%,transparent_55%)]"
                    />
                    <motion.div exit={{ scale: 0.92, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } }}>
                        <Monogram trace size={180} className="relative md:scale-125" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default IntroSplash;
