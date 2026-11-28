import type { Project } from "../types";

export const salesForecast: Project = {
    slug: "sales-forecast",
    title: { pt: "Previsão de vendas com probabilidade", en: "Sales forecast with probabilities" },
    summary: {
        pt: "Um comitê de modelos testando clima, macro e calendário contra dados reais.",
        en: "A committee of models testing weather, macro and calendar against real data.",
    },
    kind: "professional",
    category: "research",
    type: { pt: "Previsão", en: "Forecasting" },
    org: "Linus",
    company: "linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-11", end: null },
    status: "research",
    visibility: "private",
    stack: ["Python", "LightGBM", "Chronos", "BigQuery"],
    visual: { kind: "chart", variant: "band" },
    metrics: [
        { value: "20+", label: { pt: "modelos no backtest", en: "models in the backtest" } },
        { value: "17%", label: { pt: "erro anual, por partes", en: "yearly error, by parts" } },
    ],
    problem: {
        pt: "A projeção do ano seguinte era feita no sentimento.",
        en: "Next year’s projection was made on gut feeling.",
    },
    approach: {
        pt: "Mediana de um comitê de modelos, com faixa P20–P80 e teste de placebo para cada premissa.",
        en: "Median of a model committee, with a P20–P80 band and a placebo test for every assumption.",
    },
    impact: {
        pt: "Probabilidade por cenário em vez de um número só.",
        en: "A probability per scenario instead of a single number.",
    },
    related: ["linus-data-warehouse"],
};
