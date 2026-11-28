import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

// "~16 h", "−22%", "0.9942", "1.756×": whatever surrounds the first number stays put.
const NUMBER = /^(.*?)(\d+(?:\.\d+)?)(.*)$/s;

/** A metric that counts up from zero the first time it scrolls into view. */
export function CountUp({ value, duration = 1.4 }: { value: string; duration?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const reducedMotion = useReducedMotion();
    const match = NUMBER.exec(value);
    const [display, setDisplay] = useState(match && !reducedMotion ? 0 : null);

    useEffect(() => {
        if (!match || reducedMotion || !inView) return;
        const target = Number(match[2]);
        const controls = animate(0, target, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setDisplay });
        return () => controls.stop();
        // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per value when it enters the view
    }, [inView, value, reducedMotion]);

    if (!match || display === null) return <span>{value}</span>;
    const decimals = match[2].split(".")[1]?.length ?? 0;

    return (
        <span ref={ref} className="tabular-nums">
            <span aria-hidden="true">
                {match[1]}
                {display.toFixed(decimals)}
                {match[3]}
            </span>
            <span className="sr-only">{value}</span>
        </span>
    );
}
