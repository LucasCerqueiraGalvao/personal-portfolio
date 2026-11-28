import { AnimatePresence, motion } from "framer-motion";
import { useFlight } from "../../hooks/useFlight";
import { endFlight } from "../../utils/visualFlight";
import { ProjectVisual } from "./ProjectVisual";

/** Draws the illustration in transit between a project card and its page, above the page transition. */
function VisualFlightLayer() {
    const flight = useFlight();

    return (
        <AnimatePresence>
            {flight && (
                <motion.div
                    key={flight.id}
                    aria-hidden="true"
                    className="pointer-events-none fixed z-40 overflow-hidden border border-transparent"
                    initial={{ ...flight.from, borderRadius: 6 }}
                    animate={
                        flight.to
                            ? {
                                  ...flight.to,
                                  borderRadius: 8,
                                  borderColor: "var(--color-line)",
                                  transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] },
                              }
                            : { ...flight.from }
                    }
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    onAnimationComplete={() => {
                        if (flight.to) endFlight(flight.id);
                    }}
                >
                    <motion.div
                        className="h-full w-full"
                        initial={{ scale: 1.04 }}
                        animate={{ scale: flight.to ? 1 : 1.04, transition: { duration: 0.6 } }}
                    >
                        <ProjectVisual visual={flight.visual} className="h-full!" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default VisualFlightLayer;
