import type { Project } from "../types";

export const parallelStatistics: Project = {
    slug: "parallel-statistics",
    title: { pt: "Estatística em CPU e GPU", en: "Statistics on CPU and GPU" },
    summary: {
        pt: "O mesmo processamento de CSV em sequencial, OpenMP e CUDA, medido lado a lado.",
        en: "The same CSV processing sequential, with OpenMP and with CUDA, measured side by side.",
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
    visual: {
        kind: "terminal",
        lines: ["$ ./bench dataset.csv", "  sequential .. 1.00×", "  openmp ×12 .. faster", "  cuda ........ fastest", "✓ resultados.csv"],
    },
    approach: {
        pt: "Categorização, estatísticas e bootstrap em qualquer CSV, com benchmark de cada versão.",
        en: "Categorization, statistics and a bootstrap on any CSV, benchmarking each version.",
    },
};
