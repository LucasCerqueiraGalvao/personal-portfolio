import { motion } from "framer-motion";
import { useId, useState } from "react";
import { FLICKER_DELAY, FLICKER_SECONDS, WRITE_SECONDS } from "../../utils/intro";

// Great Vibes L, the disc and a Newsreader G as outlines (font size 100, baseline at y = 0),
// so the mark can be traced and never waits for a web font.
const L_PATH =
    "M79.9 31.1L79.9 31.1Q78.9 31.1 78.6 30.8Q78.3 30.4 78.3 30L78.3 30Q80.1 29.7 81.8 27.4Q83.5 25 83.5 21.9L83.5 21.9Q83.5 17 80.3 12.5Q77.1 7.9 71.3 4.1Q65.5 0.3 57.8-2.5Q50-5.2 40.8-6.5L40.8-6.5Q37.4-1.7 33.1 2.4Q28.9 6.4 23.8 8.8Q18.6 11.3 12.6 11.3L12.6 11.3Q6.3 11.3 3 8.4Q-0.3 5.5-0.3 1.7L-0.3 1.7Q-0.3-1.8 2.6-5.4Q5.4-8.9 11.3-11.3Q17.1-13.6 26.1-13.6L26.1-13.6Q33-13.6 40.1-12.4L40.1-12.4Q42.6-16.8 44.6-21.2Q46.6-25.6 48.1-29.5L48.1-29.5Q38.2-29.9 32.5-32.6Q26.8-35.2 24.4-39.2Q22-43.2 22-47.4L22-47.4Q22-52.7 25.2-57.5Q28.4-62.2 33.9-65.2Q39.4-68.2 46.2-68.2L46.2-68.2Q47-68.2 47.2-67.6Q47.4-67 47.4-66.6L47.4-66.6Q43.6-66.6 40.1-64.9Q36.5-63.2 33.7-60.4Q30.9-57.5 29.3-54Q27.6-50.5 27.6-46.8L27.6-46.8Q27.6-43.2 29.5-39.8Q31.4-36.3 36-34Q40.6-31.7 48.9-31.5L48.9-31.5Q49.8-33.8 50.5-35.8Q51.1-37.7 51.6-39.1L51.6-39.1Q54-46.3 56.8-53.4Q59.5-60.5 63.1-66.3Q66.6-72.1 71.5-75.6Q76.4-79.1 83.2-79.1L83.2-79.1Q87.6-79.1 90.1-76.6Q92.5-74.1 92.5-69.7L92.5-69.7Q92.5-65.4 90.5-60.3Q88.5-55.1 84.9-50Q81.3-44.9 76.4-40.5Q71.5-36.1 65.7-33.2Q59.9-30.3 53.5-29.6L53.5-29.6Q52-26.4 49.7-21.6Q47.4-16.7 44.2-11.6L44.2-11.6Q52.9-9.6 60.7-6.2Q68.4-2.8 74.4 1.6Q80.3 5.9 83.7 10.9Q87.1 15.8 87.1 20.7L87.1 20.7Q87.1 25.1 84.9 28.1Q82.7 31.1 79.9 31.1ZM83.2-74L83.2-74Q78.9-74 75.1-70.3Q71.3-66.5 67.9-60.4Q64.4-54.2 61.1-46.7Q57.8-39.2 54.5-31.8L54.5-31.8Q60.4-32.6 65.5-35.4Q70.6-38.2 74.8-42.3Q79-46.3 82-50.9Q85-55.5 86.6-60.0Q88.2-64.4 88.2-67.9L88.2-67.9Q88.2-70.7 87-72.4Q85.8-74 83.2-74ZM2.2 3.1L2.2 3.1Q2.2 5.6 4.9 7.5Q7.6 9.3 12.6 9.3L12.6 9.3Q20 9.3 26 4.5Q32-0.2 36.7-7L36.7-7Q31.4-7.5 26.1-7.5L26.1-7.5Q17.9-7.5 12.6-5.9Q7.3-4.2 4.8-1.8Q2.2 0.7 2.2 3.1Z";
const G_PATH =
    "M78.9-5.7L78.9-4.3L79.1-3.9L79.1-3.8Q78.7-3.6 78.3-3.5Q77.9-3.4 77.4-3.4Q77.0-3.3 76.5-3.3L76.5-3.3Q75.6-3.3 74.9-3.5Q74.3-3.7 73.8-4.2Q73.4-4.6 73.1-5.1Q72.9-5.7 72.9-6.5L72.9-6.5Q72.9-7.4 73.4-8.2Q73.8-8.9 74.6-9.3Q75.5-9.7 76.7-9.7L76.7-9.7Q77.0-9.7 77.3-9.7L77.3-9.7Q77.5-9.7 77.8-9.6L77.8-9.6L78.2-9.9L78.5-9.9L78.8-7.6L78.4-7.5L77.7-8.8Q77.5-8.9 77.3-8.9L77.3-8.9Q76.9-9.1 76.5-9.1L76.5-9.1Q76.0-9.1 75.6-8.9Q75.2-8.8 75.0-8.5Q74.7-8.2 74.6-7.8Q74.5-7.4 74.5-6.8L74.5-6.8Q74.4-5.9 74.7-5.2Q75.0-4.6 75.5-4.3Q76.0-4.0 76.7-4.0L76.7-4.0Q76.9-4.0 77.2-4.0L77.2-4.0Q77.3-4.1 77.4-4.1L77.4-4.1L77.4-5.7L76.7-6.0L76.7-6.2L79.5-6.2L79.5-6.0L78.9-5.7Z";
const VIEW_BOX = "-2 -81 96 114";
/**
 * The pen: the L's centreline in writing order (entry curl, bowl, hairline up into the top loop,
 * down the stem, round the lower loop, out along the tail), cut into short pieces. Each piece is
 * exactly as wide as the glyph is there, so at a crossing the pen uncovers only where the strokes
 * overlap, never the stroke that comes later. Each piece also starts a hair inside the previous one,
 * so no antialiased seam shows where they meet.
 */
const PEN_STROKES = [
    { d: "M47.5 -67.6C46.25 -67.38 42.08 -66.97 40 -66.3", width: 3.2, length: 7.62 },
    { d: "M40.57 -66.48L40 -66.3C37.92 -65.63 36.92 -65.07 35 -63.6", width: 4.25, length: 5.72 },
    { d: "M35.48 -63.96L35 -63.6C33.08 -62.13 30.17 -59.93 28.5 -57.5", width: 5.5, length: 8.95 },
    { d: "M28.84 -58L28.5 -57.5C26.83 -55.07 25.37 -51.75 25 -49", width: 6.8, length: 9.27 },
    { d: "M25.08 -49.59L25 -49C24.63 -46.25 25.47 -43.13 26.3 -41", width: 6.75, length: 8.19 },
    { d: "M26.08 -41.56L26.3 -41C27.13 -38.87 27.88 -37.77 30 -36.2", width: 5.85, length: 6.17 },
    { d: "M29.52 -36.56L30 -36.2C32.12 -34.63 36.17 -32.53 39 -31.6", width: 4.2, length: 10.14 },
    { d: "M38.43 -31.79L39 -31.6C41.83 -30.67 44 -30.66 47 -30.6", width: 3.35, length: 8.1 },
    { d: "M46.4 -30.61L47 -30.6C50 -30.54 54.03 -30.65 57 -31.25", width: 2.25, length: 10.04 },
    { d: "M56.41 -31.13L57 -31.25C59.97 -31.85 62.63 -33.28 64.8 -34.2", width: 3.3, length: 8.36 },
    { d: "M64.25 -33.96L64.8 -34.2C66.97 -35.13 68.47 -35.83 70 -36.8", width: 3.35, length: 5.82 },
    { d: "M69.49 -36.48L70 -36.8C71.53 -37.77 72.63 -38.8 74 -40", width: 3.5, length: 5.13 },
    { d: "M73.55 -39.6L74 -40C75.37 -41.2 76.67 -42.33 78.2 -44", width: 3.65, length: 5.8 },
    { d: "M77.79 -43.56L78.2 -44C79.73 -45.67 81.78 -48 83.2 -50", width: 3.9, length: 7.81 },
    { d: "M82.85 -49.51L83.2 -50C84.62 -52 85.82 -54.33 86.7 -56", width: 4.35, length: 6.95 },
    { d: "M86.42 -55.47L86.7 -56C87.58 -57.67 87.97 -58.5 88.5 -60", width: 4.65, length: 4.39 },
    { d: "M88.3 -59.43L88.5 -60C89.03 -61.5 89.62 -63.33 89.9 -65", width: 4.95, length: 5.2 },
    { d: "M89.8 -64.41L89.9 -65C90.18 -66.67 90.52 -68.42 90.2 -70", width: 5.45, length: 5.04 },
    { d: "M90.32 -69.41L90.2 -70C89.88 -71.58 89.03 -73.33 88 -74.5", width: 6.1, length: 5.06 },
    { d: "M88.4 -74.05L88 -74.5C86.97 -75.67 85.5 -76.7 84 -77", width: 6.5, length: 4.8 },
    { d: "M84.59 -76.88L84 -77C82.5 -77.3 80.58 -76.88 79 -76.3", width: 6.4, length: 5.11 },
    { d: "M79.56 -76.51L79 -76.3C77.42 -75.72 75.97 -74.55 74.5 -73.5", width: 7.1, length: 5.32 },
    { d: "M74.99 -73.85L74.5 -73.5C73.03 -72.45 71.53 -71.42 70.2 -70", width: 7.85, length: 5.55 },
    { d: "M70.61 -70.44L70.2 -70C68.87 -68.58 67.92 -67.33 66.5 -65", width: 8.3, length: 6.23 },
    { d: "M66.81 -65.51L66.5 -65C65.08 -62.67 63.3 -59.5 61.65 -56", width: 8.35, length: 10.23 },
    { d: "M61.91 -56.54L61.65 -56C60 -52.5 58.08 -47.58 56.6 -44", width: 7.95, length: 13.02 },
    { d: "M56.83 -44.55L56.6 -44C55.13 -40.42 53.88 -37.17 52.8 -34.5", width: 7.05, length: 10.23 },
    { d: "M53.03 -35.06L52.8 -34.5C51.72 -31.83 50.97 -30 50.1 -28", width: 6.4, length: 7.04 },
    { d: "M50.34 -28.55L50.1 -28C49.23 -26 48.55 -24.5 47.6 -22.5", width: 5.95, length: 6.04 },
    { d: "M47.86 -23.04L47.6 -22.5C46.65 -20.5 45.77 -18.5 44.4 -16", width: 4.7, length: 7.25 },
    { d: "M44.69 -16.53L44.4 -16C43.03 -13.5 40.83 -9.67 39.4 -7.5", width: 4.3, length: 9.86 },
    { d: "M39.73 -8L39.4 -7.5C37.97 -5.33 37.67 -5 35.8 -3", width: 3.9, length: 5.77 },
    { d: "M36.21 -3.44L35.8 -3C33.93 -1 30.92 2.5 28.2 4.5", width: 4.55, length: 10.69 },
    { d: "M28.68 4.14L28.2 4.5C25.48 6.5 22.2 8.05 19.5 9", width: 3.8, length: 9.83 },
    { d: "M20.07 8.8L19.5 9C16.8 9.95 14.42 10.25 12 10.2", width: 3.3, length: 7.64 },
    { d: "M12.6 10.21L12 10.2C9.58 10.15 6.8 9.9 5 8.7", width: 3.25, length: 7.25 },
    { d: "M5.5 9.03L5 8.7C3.2 7.5 1.6 4.7 1.2 3", width: 3.2, length: 6.97 },
    { d: "M1.34 3.58L1.2 3C0.8 1.3 1.8 -0.07 2.6 -1.5", width: 4.25, length: 4.84 },
    { d: "M2.31 -0.98L2.6 -1.5C3.4 -2.93 4.77 -4.53 6 -5.6", width: 5.45, length: 5.35 },
    { d: "M5.55 -5.21L6 -5.6C7.23 -6.67 8.5 -7.25 10 -7.9", width: 6.25, length: 4.63 },
    { d: "M9.45 -7.66L10 -7.9C11.5 -8.55 12.83 -9.08 15 -9.5", width: 6.85, length: 5.26 },
    { d: "M14.41 -9.39L15 -9.5C17.17 -9.92 20.17 -10.25 23 -10.4", width: 7.2, length: 8.06 },
    { d: "M22.4 -10.37L23 -10.4C25.83 -10.55 29.17 -10.6 32 -10.4", width: 7.35, length: 9.01 },
    { d: "M31.4 -10.44L32 -10.4C34.83 -10.2 37 -9.68 40 -9.2", width: 7.25, length: 8.09 },
    { d: "M39.41 -9.3L40 -9.2C43 -8.72 47 -8.22 50 -7.5", width: 7, length: 10.15 },
    { d: "M49.42 -7.64L50 -7.5C53 -6.78 55.67 -5.78 58 -4.9", width: 6.1, length: 8.42 },
    { d: "M57.44 -5.11L58 -4.9C60.33 -4.02 62.32 -3.02 64 -2.2", width: 5.7, length: 6.58 },
    { d: "M63.46 -2.46L64 -2.2C65.68 -1.38 66.6 -0.87 68.1 0", width: 5.4, length: 4.65 },
    { d: "M67.58 -0.3L68.1 0C69.6 0.87 71.55 2 73 3", width: 5.2, length: 5.75 },
    { d: "M72.51 2.66L73 3C74.45 4 75.5 4.83 76.8 6", width: 5, length: 4.85 },
    { d: "M76.35 5.6L76.8 6C78.1 7.17 79.7 8.67 80.8 10", width: 4.95, length: 5.66 },
    { d: "M80.42 9.54L80.8 10C81.9 11.33 82.72 12.67 83.4 14", width: 5, length: 4.78 },
    { d: "M83.13 13.47L83.4 14C84.08 15.33 84.6 16.67 84.9 18", width: 5.05, length: 4.28 },
    { d: "M84.77 17.41L84.9 18C85.2 19.33 85.3 20.67 85.2 22", width: 4.95, length: 4.03 },
    { d: "M85.24 21.4L85.2 22C85.1 23.33 84.8 24.83 84.3 26", width: 4.7, length: 4.12 },
    { d: "M84.54 25.45L84.3 26C83.8 27.17 83.15 28.23 82.2 29", width: 4.25, length: 3.7 },
    { d: "M82.67 28.62L82.2 29C81.25 29.77 79.37 30.28 78.6 30.6", width: 3.5, length: 3.96 },
    { d: "M79.15 30.37L78.6 30.6C77.83 30.92 77.77 30.85 77.6 30.9", width: 2.2, length: 1.05 },
];
const PEN_LENGTH = PEN_STROKES.reduce((total, stroke) => total + stroke.length, 0);

/** When the pen reaches a given fraction of the line: eases in and out like a hand (inverse of a sine ease). */
const reach = (fraction: number) => (Math.acos(1 - 2 * fraction) / Math.PI) * WRITE_SECONDS;

const PEN_TIMING = PEN_STROKES.map((_, index) => {
    const before = PEN_STROKES.slice(0, index).reduce((total, stroke) => total + stroke.length, 0);
    const start = reach(before / PEN_LENGTH);
    return { start, duration: reach((before + PEN_STROKES[index].length) / PEN_LENGTH) - start };
});

type MonogramProps = {
    /** Font size the mark matches, in pixels. */
    size?: number;
    className?: string;
    /** Write the L like a pen, end to end, then flicker the disc on like a tube light (the first-visit splash). */
    trace?: boolean;
};

/**
 * The signature mark: a Great Vibes L and a red disc where the full stop sits, with a knocked-out G.
 */
export function Monogram({ size = 40, className = "", trace = false }: MonogramProps) {
    const maskId = useId();
    // Once the pen lifts, the plain glyph takes over from the mask.
    const [written, setWritten] = useState(!trace);

    return (
        <svg
            aria-hidden="true"
            viewBox={VIEW_BOX}
            className={`block overflow-visible text-paper ${className}`}
            style={{ height: size * 1.14, width: size * 0.96 }}
        >
            {!written && (
                <mask id={maskId} maskUnits="userSpaceOnUse" x="-10" y="-90" width="115" height="130">
                    {PEN_STROKES.map((stroke, index) => {
                        const { start, duration } = PEN_TIMING[index];
                        return (
                            <motion.path
                                key={stroke.d}
                                d={stroke.d}
                                fill="none"
                                stroke="#fff"
                                strokeWidth={stroke.width}
                                // Butt caps: an empty dash draws nothing, so no dot shows before the pen gets there.
                                strokeLinecap="butt"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ pathLength: { delay: start, duration, ease: "linear" } }}
                                onAnimationComplete={index === PEN_STROKES.length - 1 ? () => setWritten(true) : undefined}
                            />
                        );
                    })}
                </mask>
            )}
            <path d={L_PATH} fill="currentColor" mask={written ? undefined : `url(#${maskId})`} />
            <motion.g
                {...(trace && {
                    initial: { opacity: 0 },
                    animate: { opacity: [0, 1, 0.15, 0.85, 0.3, 1] },
                    transition: { duration: FLICKER_SECONDS, delay: FLICKER_DELAY, times: [0, 0.15, 0.3, 0.5, 0.7, 1], ease: "linear" },
                })}
            >
                <circle cx="76.1" cy="-6.5" r="6.5" fill="#FF0000" className="drop-shadow-[0_0_3px_rgb(255_0_0/0.55)]" />
                <path d={G_PATH} fill="#0A0707" />
            </motion.g>
        </svg>
    );
}

export function DiscG({ showG = true }: { showG?: boolean }) {
    return (
        <svg
            className="inline-block"
            style={{ width: "0.13em", height: "0.13em", marginLeft: "-0.02em" }}
            viewBox="0 0 20 20"
            aria-hidden="true"
        >
            <circle cx="10" cy="10" r="10" fill="#FF0000" />
            {showG && (
                <text
                    x="10"
                    y="14.7"
                    textAnchor="middle"
                    fontFamily="'Newsreader Variable', Georgia, serif"
                    fontWeight="700"
                    fontSize="14"
                    fill="#0A0707"
                >
                    G
                </text>
            )}
        </svg>
    );
}

/** Full-name signature for the footer. */
export function Signature({ size = 34 }: { size?: number }) {
    return (
        <span aria-hidden="true" className="font-script leading-none text-paper" style={{ fontSize: size }}>
            Lucas Galvao
            <DiscG showG={size >= 32} />
        </span>
    );
}
