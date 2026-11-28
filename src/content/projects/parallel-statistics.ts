import type { Project } from "../types";

export const parallelStatistics: Project = {
    slug: "parallel-statistics",
    title: { pt: "Estatística de três jeitos: sequencial, OpenMP e CUDA", en: "Statistics three ways: serial, OpenMP, CUDA" },
    summary: {
        pt: "O mesmo cálculo em CPU, em várias threads e na GPU, medido lado a lado.",
        en: "The same computation on one core, many threads and the GPU, measured side by side.",
    },
    kind: "academic",
    category: "academic",
    type: { pt: "Computação paralela", en: "Parallel computing" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 6", en: "Team of 6" },
    period: { start: "2026" },
    status: "done",
    visibility: "private",
    stack: ["C++", "OpenMP", "CUDA"],
    approach: {
        pt: "Um programa que lê qualquer CSV, classifica cada coluna como numérica ou categórica e calcula categorização, estatísticas e bootstrap. A mesma lógica roda sequencial, em várias threads com OpenMP e em CPU+GPU com CUDA, com benchmark de cada versão.",
        en: "A program that reads any CSV, classifies each column as numeric or categorical, and runs categorization, statistics and a bootstrap. The same logic runs sequentially, multithreaded with OpenMP, and hybrid CPU+GPU with CUDA, benchmarking each version.",
    },
};
