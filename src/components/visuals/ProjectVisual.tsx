import type { ProjectVisual as Visual } from "../../content/types";
import { KEY_VARIANT_ID, optVariants } from "../../content/research-data";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const W = 400;
const H = 250;
const PAPER = "#F2ECEA";
const SIGNAL = "#FF0000";
const INK = "#0A0707";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

/** Faint dot grid: the "graph paper" every illustration sits on. */
function GridBackdrop() {
    return (
        <>
            <defs>
                <pattern id="pv-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.8" fill={PAPER} fillOpacity="0.07" />
                </pattern>
                <radialGradient id="pv-glow" cx="0.85" cy="0.1" r="0.9">
                    <stop offset="0" stopColor="#330000" style={{ stopOpacity: "var(--glow-visual)" }} />
                    <stop offset="1" stopColor="#140C0C" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width={W} height={H} fill="#140C0C" />
            <rect width={W} height={H} fill="url(#pv-glow)" />
            <rect width={W} height={H} fill="url(#pv-grid)" />
        </>
    );
}

function Pipeline({ columns, highlight, animate }: { columns: string[][]; highlight?: string; animate: boolean }) {
    const padX = 22;
    const colW = Math.min(104, (W - padX * 2 - (columns.length - 1) * 26) / columns.length);
    const gap = (W - padX * 2 - colW * columns.length) / Math.max(1, columns.length - 1);
    const nodeH = 26;

    const layout = columns.map((nodes, col) => {
        const x = padX + col * (colW + gap);
        const totalH = nodes.length * nodeH + (nodes.length - 1) * 10;
        const top = (H - totalH) / 2;
        return nodes.map((label, row) => ({ label, x, y: top + row * (nodeH + 10) }));
    });

    const links = layout.slice(0, -1).flatMap((from, col) =>
        from.flatMap((a) =>
            layout[col + 1].map((b) => ({
                d: `M${a.x + colW} ${a.y + nodeH / 2} C ${a.x + colW + gap / 2} ${a.y + nodeH / 2}, ${b.x - gap / 2} ${b.y + nodeH / 2}, ${b.x} ${b.y + nodeH / 2}`,
            }))
        )
    );

    return (
        <g>
            {links.map((link, index) => (
                <g key={index}>
                    <path d={link.d} fill="none" stroke={PAPER} strokeOpacity="0.14" strokeWidth="1" />
                    {animate && index % 2 === 0 && (
                        <circle r="2" fill={SIGNAL}>
                            <animateMotion dur={`${2.4 + (index % 5) * 0.5}s`} repeatCount="indefinite" path={link.d} begin={`${(index % 7) * 0.35}s`} />
                        </circle>
                    )}
                </g>
            ))}
            {layout.flat().map((node) => {
                const hot = node.label === highlight;
                return (
                    <g key={`${node.x}-${node.y}`}>
                        <rect
                            x={node.x}
                            y={node.y}
                            width={colW}
                            height={nodeH}
                            rx="3"
                            fill={INK}
                            stroke={hot ? SIGNAL : PAPER}
                            strokeOpacity={hot ? 1 : 0.25}
                            style={hot ? { filter: "drop-shadow(0 0 6px rgb(255 0 0 / 0.6))" } : undefined}
                        />
                        <text
                            x={node.x + colW / 2}
                            y={node.y + nodeH / 2 + 3.5}
                            textAnchor="middle"
                            fontFamily={MONO}
                            fontSize="9.5"
                            fill={PAPER}
                            fillOpacity={hot ? 1 : 0.8}
                        >
                            {node.label}
                        </text>
                    </g>
                );
            })}
        </g>
    );
}

function Dashboard({ animate }: { animate: boolean }) {
    const bars = [38, 62, 48, 80, 56, 92, 70];
    const line = "M24 196 L70 176 L116 184 L162 150 L208 160 L254 122 L300 132 L346 96 L376 104";
    return (
        <g>
            {[0, 1, 2].map((i) => (
                <g key={i}>
                    <rect x={24 + i * 122} y={24} width={108} height={52} rx="3" fill={INK} stroke={PAPER} strokeOpacity="0.16" />
                    <rect x={36 + i * 122} y={38} width={36} height={4} rx="2" fill={PAPER} fillOpacity="0.3" />
                    <rect x={36 + i * 122} y={52} width={56 - i * 8} height={12} rx="2" fill={i === 0 ? SIGNAL : PAPER} fillOpacity={i === 0 ? 0.9 : 0.75} />
                </g>
            ))}
            <rect x={24} y={92} width={228} height={134} rx="3" fill={INK} stroke={PAPER} strokeOpacity="0.16" />
            <path d={line} fill="none" stroke={SIGNAL} strokeWidth="2" strokeLinejoin="round" transform="translate(0 4) scale(0.6 1)" pathLength={1} strokeDasharray="1" strokeDashoffset={animate ? 1 : 0}>
                {animate && <animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.6s" fill="freeze" />}
            </path>
            <rect x={264} y={92} width={112} height={134} rx="3" fill={INK} stroke={PAPER} strokeOpacity="0.16" />
            {bars.map((value, i) => (
                <rect key={i} x={276 + i * 13.5} y={214 - value} width={8} height={value} rx="1.5" fill={PAPER} fillOpacity={i === 5 ? 0.9 : 0.3} />
            ))}
        </g>
    );
}

function ResearchScatter() {
    const x = (s: number) => 40 + ((Math.log10(s) + 2.3) / 2.78) * 320;
    const y = (p: number) => 210 - (Math.log10(1 + p / 100) / Math.log10(16)) * 170;
    return (
        <g>
            <line x1={x(1)} x2={x(1)} y1={28} y2={214} stroke={PAPER} strokeOpacity="0.3" strokeDasharray="3 4" />
            <line x1={36} x2={372} y1={214} y2={214} stroke={PAPER} strokeOpacity="0.15" />
            {optVariants.map((variant) => {
                const key = variant.id === KEY_VARIANT_ID;
                return (
                    <g key={variant.id}>
                        <line x1={x(variant.ci[0])} x2={x(variant.ci[1])} y1={y(variant.perplexity)} y2={y(variant.perplexity)} stroke={key ? SIGNAL : PAPER} strokeOpacity="0.5" strokeWidth="2" />
                        <circle
                            cx={x(variant.speedup)}
                            cy={y(variant.perplexity)}
                            r={key ? 6 : 4.5}
                            fill={key ? SIGNAL : PAPER}
                            style={key ? { filter: "drop-shadow(0 0 8px rgb(255 0 0 / 0.9))" } : undefined}
                        />
                    </g>
                );
            })}
            <text x={x(1) + 6} y={38} fontFamily={MONO} fontSize="9" fill={PAPER} fillOpacity="0.5">
                1× FP16
            </text>
        </g>
    );
}

function ForecastBand({ animate }: { animate: boolean }) {
    const actual = "M24 170 L60 160 L96 172 L132 150 L168 158 L204 138";
    const median = "M204 138 L240 128 L276 134 L312 116 L348 120 L376 106";
    const band = "M204 138 L240 112 L276 108 L312 84 L348 80 L376 62 L376 150 L348 160 L312 150 L276 160 L240 146 L204 138 Z";
    return (
        <g>
            <line x1={204} x2={204} y1={30} y2={220} stroke={PAPER} strokeOpacity="0.2" strokeDasharray="3 4" />
            <path d={band} fill="#330000" fillOpacity="0.9" stroke={SIGNAL} strokeOpacity="0.25" />
            <path d={actual} fill="none" stroke={PAPER} strokeWidth="2" strokeOpacity="0.85" />
            <path d={median} fill="none" stroke={SIGNAL} strokeWidth="2" strokeDasharray="5 4">
                {animate && <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.2s" repeatCount="indefinite" />}
            </path>
            <text x={212} y={46} fontFamily={MONO} fontSize="9" fill={PAPER} fillOpacity="0.55">
                P20–P80
            </text>
        </g>
    );
}

function PriceLine({ animate }: { animate: boolean }) {
    const real = "M24 180 L56 168 L88 174 L120 140 L152 150 L184 118 L216 126 L248 96 L280 108 L312 80 L344 90 L376 64";
    const pred = "M24 184 L56 166 L88 178 L120 144 L152 146 L184 122 L216 122 L248 100 L280 104 L312 84 L344 86 L376 68";
    return (
        <g>
            <path d={real} fill="none" stroke={PAPER} strokeWidth="2" strokeOpacity="0.8" />
            <path d={pred} fill="none" stroke={SIGNAL} strokeWidth="1.6" strokeDasharray="4 4">
                {animate && <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" />}
            </path>
            <text x={24} y={40} fontFamily={MONO} fontSize="10" fill={PAPER} fillOpacity="0.7">
                R² 0.9942
            </text>
        </g>
    );
}

function PhoneMap({ animate }: { animate: boolean }) {
    const route = "M168 196 L182 168 L210 160 L216 128 L240 112 L232 84 L252 62";
    return (
        <g>
            <rect x={150} y={18} width={118} height={214} rx="16" fill={INK} stroke={PAPER} strokeOpacity="0.3" />
            <clipPath id="pv-screen">
                <rect x={158} y={30} width={102} height={190} rx="9" />
            </clipPath>
            <g clipPath="url(#pv-screen)">
                <rect x={158} y={30} width={102} height={190} fill="#1a1111" />
                {[50, 80, 110, 140, 170, 200].map((yy) => (
                    <line key={yy} x1={150} x2={270} y1={yy} y2={yy + 14} stroke={PAPER} strokeOpacity="0.08" strokeWidth="5" />
                ))}
                {[176, 206, 236].map((xx) => (
                    <line key={xx} x1={xx} x2={xx - 18} y1={20} y2={240} stroke={PAPER} strokeOpacity="0.08" strokeWidth="4" />
                ))}
                <path d={route} fill="none" stroke={SIGNAL} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={animate ? 1 : 0}>
                    {animate && <animate attributeName="stroke-dashoffset" from="1" to="0" dur="2s" fill="freeze" />}
                </path>
                {[
                    [168, 196],
                    [210, 160],
                    [240, 112],
                    [252, 62],
                ].map(([cx, cy], i) => (
                    <g key={i}>
                        <circle cx={cx} cy={cy} r="6" fill={i === 3 ? SIGNAL : PAPER} />
                        <text x={cx} y={cy + 3} textAnchor="middle" fontFamily={MONO} fontSize="7" fill={INK}>
                            {i + 1}
                        </text>
                    </g>
                ))}
            </g>
            <text x={290} y={110} fontFamily={MONO} fontSize="10" fill={PAPER} fillOpacity="0.7">
                3.9 km
            </text>
            <text x={290} y={126} fontFamily={MONO} fontSize="10" fill={PAPER} fillOpacity="0.45">
                27 POIs
            </text>
        </g>
    );
}

function Terminal({ lines, animate }: { lines: string[]; animate: boolean }) {
    return (
        <g>
            <rect x={28} y={26} width={344} height={198} rx="6" fill={INK} stroke={PAPER} strokeOpacity="0.2" />
            <line x1={28} x2={372} y1={48} y2={48} stroke={PAPER} strokeOpacity="0.12" />
            {[0, 1, 2].map((i) => (
                <circle key={i} cx={44 + i * 12} cy={37} r="3.5" fill={i === 0 ? SIGNAL : PAPER} fillOpacity={i === 0 ? 0.9 : 0.25} />
            ))}
            {lines.slice(0, 7).map((line, i) => (
                <text key={i} x={44} y={74 + i * 21} fontFamily={MONO} fontSize="11" fill={line.startsWith("✓") ? SIGNAL : PAPER} fillOpacity={line.startsWith("$") || line.startsWith(">") ? 1 : 0.65} opacity={animate ? 0 : 1}>
                    {line}
                    {animate && <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin={`${0.2 + i * 0.35}s`} fill="freeze" />}
                </text>
            ))}
        </g>
    );
}

function Cipher({ animate }: { animate: boolean }) {
    const bytes = ["2B", "7E", "15", "16", "28", "AE", "D2", "A6", "AB", "F7", "15", "88", "09", "CF", "4F", "3C"];
    return (
        <g>
            {bytes.map((byte, i) => {
                const col = i % 4;
                const row = Math.floor(i / 4);
                const hot = (row + col) % 3 === 0;
                return (
                    <g key={i}>
                        <rect x={112 + col * 46} y={34 + row * 46} width={38} height={38} rx="3" fill={hot ? "#330000" : INK} stroke={hot ? SIGNAL : PAPER} strokeOpacity={hot ? 0.8 : 0.2}>
                            {animate && hot && <animate attributeName="stroke-opacity" values="0.8;0.2;0.8" dur="2.4s" begin={`${i * 0.15}s`} repeatCount="indefinite" />}
                        </rect>
                        <text x={131 + col * 46} y={57 + row * 46} textAnchor="middle" fontFamily={MONO} fontSize="12" fill={PAPER} fillOpacity="0.85">
                            {byte}
                        </text>
                    </g>
                );
            })}
        </g>
    );
}

/** Illustration in the site's own drawing style; 16:10, scales to its container. */
export function ProjectVisual({ visual, className = "" }: { visual: Visual; className?: string }) {
    const animate = !useReducedMotion();

    return (
        <svg viewBox={`0 0 ${W} ${H}`} className={`block h-auto w-full ${className}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
            <GridBackdrop />
            {visual.kind === "pipeline" && <Pipeline columns={visual.columns} highlight={visual.highlight} animate={animate} />}
            {visual.kind === "dashboard" && <Dashboard animate={animate} />}
            {visual.kind === "chart" && visual.variant === "scatter" && <ResearchScatter />}
            {visual.kind === "chart" && visual.variant === "band" && <ForecastBand animate={animate} />}
            {visual.kind === "chart" && visual.variant === "line" && <PriceLine animate={animate} />}
            {visual.kind === "app" && <PhoneMap animate={animate} />}
            {visual.kind === "terminal" && <Terminal lines={visual.lines} animate={animate} />}
            {visual.kind === "cipher" && <Cipher animate={animate} />}
        </svg>
    );
}
