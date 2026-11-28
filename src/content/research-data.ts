import type { Localized } from "./types";

/**
 * OPT-6.7B, prefill phase, RTX 4070 Ti SUPER.
 * Source: scientific-initiation/fases/01_validacao_conceitual/evidencias/benchmarks/
 * modelos_opt_6_7b_2026-09-16/analise_modelos/resumo_{desempenho,qualidade}.csv
 */
export type CompressionVariant = {
    id: string;
    label: Localized;
    scope: "blocks" | "attention";
    technique: "int8-dynamic" | "int8-weight-only" | "pruning-2to4";
    /** Median speedup over FP16 baseline. */
    speedup: number;
    /** 95% confidence interval of the speedup. */
    ci: [number, number];
    /** Peak memory relative to baseline (1 = same). */
    memory: number;
    /** Perplexity change in percent (165 = +165%). */
    perplexity: number;
};

export const optVariants: CompressionVariant[] = [
    {
        id: "blocks_int8_dynamic",
        label: { pt: "Blocos · INT8 dinâmico", en: "Blocks · INT8 dynamic" },
        scope: "blocks",
        technique: "int8-dynamic",
        speedup: 1.7556,
        ci: [1.1707, 2.1369],
        memory: 0.5165,
        perplexity: 165.05,
    },
    {
        id: "attention_int8_dynamic",
        label: { pt: "Atenção · INT8 dinâmico", en: "Attention · INT8 dynamic" },
        scope: "attention",
        technique: "int8-dynamic",
        speedup: 1.1693,
        ci: [1.0093, 1.2486],
        memory: 0.8389,
        perplexity: 8.55,
    },
    {
        id: "blocks_pruning_2to4",
        label: { pt: "Blocos · pruning 2:4", en: "Blocks · 2:4 pruning" },
        scope: "blocks",
        technique: "pruning-2to4",
        speedup: 1.073,
        ci: [1.0168, 1.2276],
        memory: 0.5767,
        perplexity: 994.99,
    },
    {
        id: "attention_pruning_2to4",
        label: { pt: "Atenção · pruning 2:4", en: "Attention · 2:4 pruning" },
        scope: "attention",
        technique: "pruning-2to4",
        speedup: 1.0298,
        ci: [0.9742, 1.1111],
        memory: 0.8589,
        perplexity: 38.82,
    },
    {
        id: "attention_int8_weight_only",
        label: { pt: "Atenção · INT8 só pesos", en: "Attention · INT8 weight-only" },
        scope: "attention",
        technique: "int8-weight-only",
        speedup: 0.0261,
        ci: [0.0252, 0.0336],
        memory: 0.8389,
        perplexity: 0,
    },
    {
        id: "blocks_int8_weight_only",
        label: { pt: "Blocos · INT8 só pesos", en: "Blocks · INT8 weight-only" },
        scope: "blocks",
        technique: "int8-weight-only",
        speedup: 0.009,
        ci: [0.0087, 0.0118],
        memory: 0.5165,
        perplexity: 0,
    },
];

export const KEY_VARIANT_ID = "blocks_int8_dynamic";
