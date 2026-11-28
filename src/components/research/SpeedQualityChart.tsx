import { useState } from "react";
import { KEY_VARIANT_ID, optVariants, type CompressionVariant } from "../../content/research-data";
import { useLang } from "../../hooks/useLang";

const WIDTH = 640;
const HEIGHT = 380;
const MARGIN = { top: 20, right: 28, bottom: 58, left: 64 };
const PLOT_W = WIDTH - MARGIN.left - MARGIN.right;
const PLOT_H = HEIGHT - MARGIN.top - MARGIN.bottom;

const X_DOMAIN = [Math.log10(0.005), Math.log10(3)];
const X_TICKS = [0.01, 0.1, 0.5, 1, 2];
/** Perplexity change on a log(1 + Δ) scale so +8% and +995% both stay readable. */
const Y_MAX = Math.log10(16);
const Y_TICKS = [0, 25, 100, 200, 500, 1000];

const x = (speedup: number) =>
    MARGIN.left + ((Math.log10(speedup) - X_DOMAIN[0]) / (X_DOMAIN[1] - X_DOMAIN[0])) * PLOT_W;
const y = (perplexity: number) => MARGIN.top + PLOT_H - (Math.log10(1 + perplexity / 100) / Y_MAX) * PLOT_H;

function formatSpeedup(value: number) {
    return `${value < 0.1 ? value.toFixed(3) : value.toFixed(2)}×`;
}

function formatPerplexity(value: number) {
    return value < 0.5 ? "≈ 0%" : `+${value < 10 ? value.toFixed(1) : Math.round(value)}%`;
}

/** Direct labels only where they carry the argument; everything else is in the tooltip and the table. */
const LABELS: Record<string, { dx: number; dy: number; anchor: "start" | "end" }> = {
    blocks_int8_dynamic: { dx: -12, dy: -12, anchor: "end" },
    blocks_pruning_2to4: { dx: -12, dy: 4, anchor: "end" },
    attention_int8_weight_only: { dx: 12, dy: -12, anchor: "start" },
};

export function SpeedQualityChart() {
    const { t, l } = useLang();
    const [active, setActive] = useState<CompressionVariant | null>(null);

    return (
        <div className="flex flex-col gap-3">
            <div className="theme-dark relative rounded-[3px] border border-line bg-furniture p-3 sm:p-5">
                <svg
                    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                    className="block h-auto w-full"
                    role="img"
                    aria-label={t("chart.summary")}
                    onMouseLeave={() => setActive(null)}
                >
                    {/* Grid */}
                    {Y_TICKS.map((tick) => (
                        <g key={`y${tick}`}>
                            <line x1={MARGIN.left} x2={WIDTH - MARGIN.right} y1={y(tick)} y2={y(tick)} stroke="rgb(242 236 234 / 0.06)" />
                            <text x={MARGIN.left - 10} y={y(tick) + 4} textAnchor="end" className="fill-graphite font-mono text-[11px]">
                                {tick === 0 ? "0%" : `+${tick}%`}
                            </text>
                        </g>
                    ))}
                    {X_TICKS.map((tick) => (
                        <text key={`x${tick}`} x={x(tick)} y={HEIGHT - MARGIN.bottom + 20} textAnchor="middle" className="fill-graphite font-mono text-[11px]">
                            {tick}×
                        </text>
                    ))}

                    {/* Baseline: FP16 speed */}
                    <line x1={x(1)} x2={x(1)} y1={MARGIN.top} y2={HEIGHT - MARGIN.bottom} stroke="rgb(242 236 234 / 0.35)" strokeDasharray="3 4" />
                    <text x={x(1) - 8} y={MARGIN.top + 12} textAnchor="end" className="fill-graphite font-mono text-[11px]">
                        ← {t("chart.slower")}
                    </text>
                    <text x={x(1) + 8} y={MARGIN.top + 12} className="fill-graphite font-mono text-[11px]">
                        {t("chart.faster")} →
                    </text>

                    {/* Axis titles */}
                    <text x={MARGIN.left + PLOT_W / 2} y={HEIGHT - 12} textAnchor="middle" className="fill-graphite font-mono text-[11px]">
                        {t("chart.x")}
                    </text>
                    <text
                        transform={`translate(14 ${MARGIN.top + PLOT_H / 2}) rotate(-90)`}
                        textAnchor="middle"
                        className="fill-graphite font-mono text-[11px]"
                    >
                        {t("chart.y")}
                    </text>

                    {/* Points with 95% intervals */}
                    {optVariants.map((variant) => {
                        const isKey = variant.id === KEY_VARIANT_ID;
                        const isActive = active?.id === variant.id;
                        const cx = x(variant.speedup);
                        const cy = y(variant.perplexity);
                        const color = isKey ? "#FF0000" : "#F2ECEA";
                        const label = LABELS[variant.id];

                        return (
                            <g
                                key={variant.id}
                                tabIndex={0}
                                role="button"
                                aria-label={`${l(variant.label)}: ${formatSpeedup(variant.speedup)}, ${t("chart.perplexity")} ${formatPerplexity(variant.perplexity)}`}
                                onMouseEnter={() => setActive(variant)}
                                onFocus={() => setActive(variant)}
                                onBlur={() => setActive(null)}
                                className="cursor-default outline-none"
                            >
                                <line
                                    x1={x(variant.ci[0])}
                                    x2={x(variant.ci[1])}
                                    y1={cy}
                                    y2={cy}
                                    stroke={color}
                                    strokeOpacity={isKey ? 0.7 : 0.4}
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                />
                                <circle cx={cx} cy={cy} r={18} fill="transparent" />
                                {isActive && <circle cx={cx} cy={cy} r={10} fill="none" stroke={color} strokeOpacity={0.5} />}
                                <circle
                                    cx={cx}
                                    cy={cy}
                                    r={5}
                                    fill={isKey ? "#FF0000" : variant.technique === "int8-weight-only" ? "#140C0C" : "#F2ECEA"}
                                    stroke={isKey ? "#FF0000" : "#F2ECEA"}
                                    strokeWidth={2}
                                    style={isKey ? { filter: "drop-shadow(0 0 6px rgb(255 0 0 / 0.8))" } : undefined}
                                />
                                {label && (
                                    <text
                                        x={cx + label.dx}
                                        y={cy + label.dy}
                                        textAnchor={label.anchor}
                                        className="fill-mist font-mono text-[11px]"
                                    >
                                        {variant.technique === "int8-weight-only"
                                            ? l({ pt: "INT8 só pesos ×2", en: "INT8 weight-only ×2" })
                                            : l(variant.label)}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </svg>

                {active && (
                    <div
                        role="status"
                        className="pointer-events-none absolute z-10 w-56 rounded-[3px] border border-line-strong bg-ink/95 p-3 text-xs shadow-[0_8px_30px_rgb(0_0_0/0.5)]"
                        style={{
                            // Beside the point, on whichever side has room, so it never covers the mark.
                            left:
                                x(active.speedup) > WIDTH / 2
                                    ? `max(8px, calc(${(x(active.speedup) / WIDTH) * 100}% - 244px))`
                                    : `min(calc(100% - 232px), calc(${(x(active.speedup) / WIDTH) * 100}% + 20px))`,
                            top: `clamp(8px, calc(${(y(active.perplexity) / HEIGHT) * 100}% - 56px), calc(100% - 132px))`,
                        }}
                    >
                        <div className="mb-2 text-[13px] text-paper">{l(active.label)}</div>
                        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-graphite">
                            <dt>{t("chart.speedup")}</dt>
                            <dd className="m-0 text-right text-paper">{formatSpeedup(active.speedup)}</dd>
                            <dt>{t("chart.ci")}</dt>
                            <dd className="m-0 text-right">
                                {formatSpeedup(active.ci[0])} – {formatSpeedup(active.ci[1])}
                            </dd>
                            <dt>{t("chart.perplexity")}</dt>
                            <dd className={`m-0 text-right ${active.perplexity > 100 ? "text-signal" : "text-paper"}`}>
                                {formatPerplexity(active.perplexity)}
                            </dd>
                            <dt>{t("chart.memory")}</dt>
                            <dd className="m-0 text-right">{Math.round(active.memory * 100)}%</dd>
                        </dl>
                    </div>
                )}
            </div>

            <details className="group text-[13px] text-graphite">
                <summary className="cursor-pointer font-mono text-xs text-graphite hover:text-paper">{t("chart.showTable")}</summary>
                <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[520px] border-collapse font-mono text-xs">
                        <thead>
                            <tr className="border-b border-line-strong text-left text-graphite">
                                <th className="py-2 pr-4 font-normal">{t("chart.variant")}</th>
                                <th className="py-2 pr-4 text-right font-normal">{t("chart.speedup")}</th>
                                <th className="py-2 pr-4 text-right font-normal">{t("chart.ci")}</th>
                                <th className="py-2 pr-4 text-right font-normal">{t("chart.perplexity")}</th>
                                <th className="py-2 text-right font-normal">{t("chart.memory")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {optVariants.map((variant) => (
                                <tr key={variant.id} className="border-b border-line text-mist">
                                    <td className="py-2 pr-4 font-sans text-[13px]">{l(variant.label)}</td>
                                    <td className="py-2 pr-4 text-right">{formatSpeedup(variant.speedup)}</td>
                                    <td className="py-2 pr-4 text-right">
                                        {formatSpeedup(variant.ci[0])} – {formatSpeedup(variant.ci[1])}
                                    </td>
                                    <td className="py-2 pr-4 text-right">{formatPerplexity(variant.perplexity)}</td>
                                    <td className="py-2 text-right">{Math.round(variant.memory * 100)}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </details>
        </div>
    );
}

/** Two paired bars for the home page: what INT8 blocks gained, and what they cost. */
export function TradeoffBars() {
    const { t } = useLang();
    const key = optVariants.find((variant) => variant.id === KEY_VARIANT_ID)!;
    const speedPct = Math.min(100, (key.speedup - 1) * 100);
    const pplPct = Math.min(100, (key.perplexity / 200) * 100);

    return (
        <div className="flex flex-col gap-[22px] rounded-[4px] border border-line bg-furniture p-7">
            <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-xs text-graphite">
                    <span>{t("home.fig1Speed")}</span>
                    <span className="text-paper">{key.speedup.toFixed(3)}×</span>
                </div>
                <div className="relative h-2.5 rounded-[1px] bg-paper/[0.06]">
                    <div className="absolute inset-y-0 left-0 bg-paper/25" style={{ width: `${speedPct}%` }} />
                    <div className="absolute -inset-y-[3px] w-0.5 bg-paper" style={{ left: `${speedPct}%` }} />
                </div>
                <div className="flex justify-between font-mono text-[11px] text-graphite">
                    <span>{t("home.fig1Baseline")}</span>
                    <span>2.0×</span>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-xs text-graphite">
                    <span>{t("home.fig1Ppl")}</span>
                    <span className="text-signal">+{Math.round(key.perplexity)}%</span>
                </div>
                <div className="relative h-2.5 rounded-[1px] bg-paper/[0.06]">
                    <div className="absolute inset-y-0 left-0 bg-glow" style={{ width: `${pplPct}%` }} />
                    <div
                        className="absolute -inset-y-[3px] w-0.5 bg-signal shadow-[0_0_8px_rgb(255_0_0/0.8)]"
                        style={{ left: `${pplPct}%` }}
                    />
                </div>
                <div className="flex justify-between font-mono text-[11px] text-graphite">
                    <span>0%</span>
                    <span>+200%</span>
                </div>
            </div>
        </div>
    );
}
