import type { Project } from "../types";

export const b3StockPrediction: Project = {
    slug: "b3-stock-prediction",
    title: { pt: "Predição de ações da B3", en: "Stock prediction on B3" },
    summary: {
        pt: "XGBoost, LSTM e GRU com variáveis endógenas e exógenas.",
        en: "XGBoost, LSTM and GRU with endogenous and exogenous variables.",
    },
    intro: {
        pt: "Previsão de séries temporais de ações da B3 integrando preços e volumes históricos com indicadores macroeconômicos, sobre uma infraestrutura com PostgreSQL e Parquet. Na etapa final, o XGBoost foi avaliado em séries de janeiro de 2020 a dezembro de 2023.",
        en: "Time-series forecasting for B3 stocks combining historical prices and volumes with macroeconomic indicators, on a PostgreSQL and Parquet stack. In the final stage, XGBoost was evaluated on series from January 2020 to December 2023.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa", en: "Research" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 6", en: "Team of 6" },
    period: { start: "2025" },
    status: "done",
    visibility: "public",
    stack: ["XGBoost", "LSTM", "GRU", "PostgreSQL"],
    metrics: [
        { value: "0.9942", label: "R²" },
        { value: "4.35%", label: "sMAPE" },
        { value: "0.58", label: "MAE" },
    ],
    links: { repo: "https://github.com/LucasCerqueiraGalvao/machine-learning-research" },
};

export const energyTransparency: Project = {
    slug: "energy-transparency",
    title: { pt: "Transparência nos gastos de energia", en: "Energy spending transparency" },
    summary: {
        pt: "Dois conjuntos de dados abertos, cruzados para medir o que dá e o que não dá para saber.",
        en: "Two open datasets, joined to measure what can and can’t be known.",
    },
    intro: {
        pt: "Coleta, limpeza e correlação de dados abertos sobre gasto e consumo de energia elétrica, com painéis em Power BI e uma interface web, para expor padrões e limites de acesso aos dados.",
        en: "Collecting, cleaning and correlating open data on electricity spending and consumption, with Power BI dashboards and a web interface, to expose patterns and the limits of data access.",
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
    links: { repo: "https://github.com/LucasCerqueiraGalvao/global-energy-analysis" },
};

export const aesInC: Project = {
    slug: "aes-in-c",
    title: { pt: "Criptografia AES em C", en: "AES cryptography in C" },
    summary: {
        pt: "SubBytes, ShiftRows, MixColumns e expansão de chave, implementados do zero.",
        en: "SubBytes, ShiftRows, MixColumns and key expansion, written from scratch.",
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
    approach: {
        pt: "Estudo das transformações e dos modos de operação do AES, com uma implementação em C e análise de segurança e desempenho.",
        en: "A study of AES transformations and modes of operation, with an implementation in C and an analysis of security and performance.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/aes-in-c" },
};

export const mastersFwi: Project = {
    slug: "masters-fwi-co2",
    title: {
        pt: "Redes neurais e FWI para armazenamento de CO₂",
        en: "Neural networks and FWI for CO₂ storage",
    },
    summary: {
        pt: "Geração de modelos integrada a Full Waveform Inversion para prever alvos de armazenamento geológico.",
        en: "Model generation integrated with Full Waveform Inversion to predict geological storage targets.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Mestrado", en: "Master’s" },
    org: "FAPESP",
    period: { start: "2027", end: null },
    status: "proposal",
    visibility: "private",
    stack: ["PyTorch", "FWI"],
    draft: true,
};
