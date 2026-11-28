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
            pt: "U-Net para reconstruir velocidade e fator Q em meios viscoacústicos. UNIFESP.",
            en: "A U-Net to rebuild velocity and quality factor Q in viscoacoustic media. UNIFESP.",
        },
    },
];

/**
 * Each tool gets its most recognisable letter: PyTorch is T so it doesn't collide with Python,
 * and Spark is Sp so it doesn't collide with SQL. Ordered data → cloud → AI.
 */
export const toolbox: Tool[] = [
    { initial: "P", name: "Python" },
    { initial: "S", name: "SQL" },
    { initial: "B", name: "BigQuery" },
    { initial: "A", name: "Airflow" },
    { initial: "Sp", name: "Spark" },
    { initial: "K", name: "Kafka" },
    { initial: "d", name: "dbt" },
    { initial: "G", name: "GCP" },
    { initial: "D", name: "Docker" },
    { initial: "T", name: "PyTorch" },
    { initial: "C", name: "CUDA" },
];
