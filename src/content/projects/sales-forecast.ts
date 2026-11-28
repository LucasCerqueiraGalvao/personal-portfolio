import type { Project } from "../types";

export const salesForecast: Project = {
    slug: "sales-forecast",
    title: { pt: "Previsão de vendas com clima e macroeconomia", en: "Sales forecast with weather and macro data" },
    summary: {
        pt: "Quanto do que se vende é explicado pelo tempo lá fora e pela economia?",
        en: "How much of what sells is explained by the weather and the economy?",
    },
    kind: "professional",
    category: "research",
    type: { pt: "Previsão", en: "Forecasting" },
    org: "Linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-11", end: null },
    status: "research",
    visibility: "private",
    stack: ["Python", "LightGBM", "Chronos", "BigQuery"],
    problem: {
        pt: "A projeção de vendas do ano seguinte era feita no sentimento, com premissas de chuva, El Niño, calendário e macroeconomia que nunca tinham sido testadas com dados.",
        en: "Next year’s sales projection was made on gut feeling, with assumptions about rain, El Niño, the calendar and the economy that had never been tested against data.",
    },
    approach: {
        pt: "Uma bancada de backtest com mais de vinte modelos, de réguas simples a LightGBM e modelos pré-treinados como Chronos e TimesFM. A previsão final é um comitê: a mediana dos modelos por tipo de venda, com faixa P20–P80 tirada do erro histórico. Cada premissa de clima e macro foi ligada e desligada, com teste de placebo, antes de entrar.",
        en: "A backtest bench with more than twenty models, from simple baselines to LightGBM and pre-trained models such as Chronos and TimesFM. The final forecast is a committee: the median of the models per sales type, with a P20–P80 band taken from historical error. Each weather and macro assumption was switched on and off, with a placebo test, before it was allowed in.",
    },
    impact: {
        pt: "Prever pelas partes errou menos que prever o total direto (17–18% contra 21,6% no ano). Macro e clima não passaram no teste de placebo e viraram premissas de cenário, não variáveis do modelo. A saída é uma probabilidade por cenário, não um número só.",
        en: "Forecasting by parts erred less than forecasting the total directly (17–18% vs 21.6% over the year). Macro and weather failed the placebo test and became scenario assumptions, not model inputs. The output is a probability per scenario, not a single number.",
    },
    related: ["linus-data-warehouse"],
};
