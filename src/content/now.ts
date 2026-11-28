import type { NowItem, Tool } from "./types";

/** Update together with `profile.lastUpdated`. */
export const now: NowItem[] = [
    {
        title: { pt: "Engenheiro de Dados, Linus", en: "Data Engineer, Linus" },
        detail: { pt: "Warehouse no BigQuery, serviços no Cloud Run, BI.", en: "BigQuery warehouse, Cloud Run services, BI." },
    },
    {
        title: { pt: "Iniciação científica, LPCIAD", en: "Undergraduate research, LPCIAD" },
        detail: { pt: "Pruning vs INT8 em OPT 1.3B–6.7B.", en: "Pruning vs INT8 on OPT 1.3B–6.7B." },
    },
    {
        title: { pt: "Mestrado, em preparação", en: "Master’s, in preparation" },
        detail: {
            pt: "Redes neurais + Full Waveform Inversion para armazenamento de CO₂. FAPESP.",
            en: "Neural networks + Full Waveform Inversion for CO₂ storage. FAPESP.",
        },
    },
    {
        title: { pt: "Terminando duas graduações", en: "Finishing two degrees" },
        detail: {
            pt: "Ciência da Computação na UNISANTOS e ADS na FATEC. Dez 2026.",
            en: "CS at UNISANTOS and Systems Analysis at FATEC. Dec 2026.",
        },
    },
];

/** Each tool gets its most recognisable letter (PyTorch is T, so it doesn't collide with Python). */
export const toolbox: Tool[] = [
    { initial: "P", name: "Python" },
    { initial: "S", name: "SQL" },
    { initial: "B", name: "BigQuery" },
    { initial: "T", name: "PyTorch" },
    { initial: "C", name: "CUDA" },
    { initial: "D", name: "Docker" },
    { initial: "G", name: "GCP" },
    { initial: "d", name: "dbt" },
];
