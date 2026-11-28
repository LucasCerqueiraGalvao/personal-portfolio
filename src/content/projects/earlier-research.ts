import type { Project } from "../types";

export const b3StockPrediction: Project = {
    slug: "b3-stock-prediction",
    title: { pt: "Predição de ações da B3", en: "Stock prediction on B3" },
    summary: {
        pt: "XGBoost, LSTM e GRU com variáveis endógenas e exógenas.",
        en: "XGBoost, LSTM and GRU with endogenous and exogenous variables.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa", en: "Research" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 6", en: "Team of 6" },
    period: { start: "2025" },
    status: "done",
    visibility: "public",
    stack: ["Python", "XGBoost", "LSTM", "PostgreSQL"],
    visual: { kind: "chart", variant: "line" },
    metrics: [
        { value: "0.9942", label: "R²" },
        { value: "4.35%", label: "sMAPE" },
    ],
    approach: {
        pt: "Preços e volumes com indicadores macro, de 2020 a 2023, sobre PostgreSQL e Parquet.",
        en: "Prices and volumes with macro indicators, 2020 to 2023, on PostgreSQL and Parquet.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/machine-learning-research" },
};

export const energyTransparency: Project = {
    slug: "energy-transparency",
    title: { pt: "Transparência nos gastos de energia", en: "Energy spending transparency" },
    summary: {
        pt: "Dois conjuntos de dados abertos, cruzados para medir o que dá para saber.",
        en: "Two open datasets, joined to measure what can be known.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa", en: "Research" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 5", en: "Team of 5" },
    period: { start: "2024" },
    status: "done",
    visibility: "public",
    stack: ["Python", "Pandas", "Power BI"],
    visual: { kind: "dashboard" },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/global-energy-analysis" },
};

export const aesInC: Project = {
    slug: "aes-in-c",
    title: { pt: "AES em C", en: "AES in C" },
    summary: {
        pt: "SubBytes, ShiftRows, MixColumns e expansão de chave, do zero.",
        en: "SubBytes, ShiftRows, MixColumns and key expansion, from scratch.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa", en: "Research" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 5", en: "Team of 5" },
    period: { start: "2023" },
    status: "done",
    visibility: "public",
    stack: ["C"],
    visual: { kind: "cipher" },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/aes-in-c" },
};

export const mastersViscoacoustic: Project = {
    slug: "masters-viscoacoustic-unet",
    title: { pt: "Velocidade e fator Q com uma U-Net", en: "Velocity and Q with a U-Net" },
    summary: {
        pt: "Reconstrução conjunta de velocidade e atenuação a partir de sismogramas viscoacústicos.",
        en: "Joint reconstruction of velocity and attenuation from viscoacoustic seismograms.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Mestrado", en: "Master’s" },
    org: "UNIFESP",
    period: { start: "2027", end: "2028-12" },
    status: "proposal",
    visibility: "private",
    stack: ["Python", "PyTorch", "U-Net"],
    visual: { kind: "chart", variant: "band" },
    problem: {
        pt: "Redes que reconstroem o subsolo a partir de sismogramas ignoram a dissipação do meio.",
        en: "Networks that rebuild the subsurface from seismograms ignore how the medium dissipates energy.",
    },
    approach: {
        pt: "Uma U-Net com codificador compartilhado e duas saídas estima juntas a velocidade e o fator Q, com Q em escala logarítmica.",
        en: "A U-Net with a shared encoder and two heads estimates velocity and Q together, with Q on a log scale.",
    },
    impact: {
        pt: "Saber quando os dados sísmicos bastam para aprender efeitos cinemáticos e dissipativos ao mesmo tempo.",
        en: "Learning when seismic data carry enough information to learn kinematic and dissipative effects together.",
    },
};
