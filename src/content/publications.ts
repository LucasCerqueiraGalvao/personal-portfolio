import type { Award, Publication, Talk } from "./types";

export const publications: Publication[] = [
    {
        id: "b3-2025",
        type: "full-paper",
        year: 2025,
        title: "Predição de Séries Temporais de Ações da B3 com Modelo de Machine Learning Integrando Variáveis Endógenas e Exógenas sob Arquiteturas de Big Data",
        gloss: {
            pt: "Séries temporais da B3 com XGBoost, LSTM e GRU, variáveis endógenas e exógenas.",
            en: "B3 stock time series with XGBoost, LSTM and GRU, using endogenous and exogenous variables.",
        },
        citation: "LIMA, A. A.; SANTOS, F. B.; CARDOSO, J. G. H.; CARMONA NETO, L.; GALVÃO, L. C.; CARVALHO, J. P. L.",
        venue: {
            pt: "Anais da IV Mostra de Atividades de Pesquisa (IV MAP), UNISANTOS, Santos, 2025.",
            en: "Proceedings of the IV MAP research showcase, UNISANTOS, Santos, 2025.",
        },
        note: "R² 0.9942 · sMAPE 4.35%",
        project: "b3-stock-prediction",
    },
    {
        id: "transformers-2026",
        type: "abstract",
        year: 2026,
        title: "Eficiência Computacional em Operadores de Transformers: Comparação entre Quantização e Pruning",
        gloss: {
            pt: "Pruning e quantização INT8 medidos juntos: erro, velocidade, memória e qualidade.",
            en: "Pruning and INT8 quantization measured together: error, speed, memory and quality.",
        },
        citation: "GALVÃO, L. C.; OLIVEIRA, W. S.",
        venue: "I Simpósio de Ciência de Dados das FATECs, 2026.",
        award: { pt: "2º lugar, Melhores Artigos", en: "2nd place, Best Papers" },
        project: "transformer-efficiency",
    },
    {
        id: "energy-2024",
        type: "abstract",
        year: 2024,
        title: "Análise da Transparência nos Gastos de Energia",
        gloss: {
            pt: "Correlação entre dois conjuntos de dados abertos sobre gasto e consumo de energia.",
            en: "Correlating two open datasets on energy spending and consumption.",
        },
        citation: "SANTOS, F. B.; CARDOSO, J. G. H.; CARMONA NETO, L.; GALVÃO, L. C.; MARTINS, P. H. B.",
        venue: "III MAP, UNISANTOS, 2024.",
        project: "energy-transparency",
    },
    {
        id: "aes-2023",
        type: "abstract",
        year: 2023,
        title: "Análise e Estudo das Implicações do Padrão de Criptografia Avançada (AES)",
        gloss: {
            pt: "O AES por dentro, com uma implementação em C.",
            en: "Inside AES, with an implementation in C.",
        },
        citation: "SANTOS, F. B.; SILVESTRE, G. S.; CARMONA NETO, L.; GALVÃO, L. C.; MARTINS, P. H. B.",
        venue: "II MAP, UNISANTOS, 2023.",
        project: "aes-in-c",
    },
];

export const talks: Talk[] = [
    {
        year: 2026,
        title: { pt: "Eficiência em Transformers", en: "Transformer efficiency" },
        venue: "I Simpósio de Ciência de Dados das FATECs",
    },
    { year: 2025, title: { pt: "Predição de ações na B3", en: "Stock prediction on B3" }, venue: "IV MAP UNISANTOS" },
    {
        year: 2024,
        title: { pt: "Transparência nos gastos de energia", en: "Energy spending transparency" },
        venue: "III MAP UNISANTOS",
    },
    { year: 2023, title: { pt: "AES em C", en: "AES in C" }, venue: "II MAP UNISANTOS" },
];

export const awards: Award[] = [
    {
        year: 2026,
        title: { pt: "Melhores Artigos", en: "Best Papers" },
        detail: "I Simpósio de Ciência de Dados das FATECs",
        result: { pt: "2º", en: "2nd" },
        highlight: "signal",
    },
    {
        year: 2025,
        title: "XVIII Maratona de Programação Santo Scuderi",
        detail: "UNISANTOS",
        result: { pt: "5º", en: "5th" },
    },
    {
        year: 2025,
        title: "AWS Academy Cloud Foundations",
        result: { pt: "cert.", en: "cert." },
        link: "https://www.credly.com/badges/7d9a2cc8-d89c-474f-99b8-8f454a62461f",
    },
    {
        year: 2024,
        title: "XVII Maratona de Programação Santo Scuderi",
        detail: { pt: "UNISANTOS · equipe Portugol Devoteers", en: "UNISANTOS · team Portugol Devoteers" },
        result: { pt: "3º", en: "3rd" },
        highlight: "paper",
    },
    {
        year: 2023,
        title: "XVI Maratona de Programação Santo Scuderi",
        detail: "UNISANTOS",
        result: { pt: "7º", en: "7th" },
    },
    {
        year: 2023,
        title: { pt: "Olimpíada Brasileira de Informática", en: "Brazilian Olympiad in Informatics" },
        detail: {
            pt: "Único classificado de Santos para a 2ª fase",
            en: "Only qualifier from Santos for the 2nd phase",
        },
        result: { pt: "2ª fase", en: "2nd phase" },
    },
];

export type TechnicalProduction = {
    year: number;
    title: string;
    kind: { pt: string; en: string };
    project?: string;
};

export const technicalProduction: TechnicalProduction[] = [
    {
        year: 2026,
        title: "Explora+ · Plataforma de Planejamento de Rotas Turísticas Personalizadas",
        kind: { pt: "Software sem registro", en: "Unregistered software" },
        project: "explora-plus",
    },
];

export type EventParticipation = {
    year: number;
    name: string;
};

/** "Participação em eventos" from the Lattes CV, newest first. */
export const events: EventParticipation[] = [
    { year: 2026, name: "I Simpósio de Ciência de Dados das FATECs" },
    { year: 2026, name: "Copa Primeiro Código · Escola Horizonte de Código" },
    { year: 2026, name: "Desafio Python de Algoritmos · Python Academy" },
    { year: 2025, name: "XVIII Maratona de Programação Santo Scuderi" },
    { year: 2025, name: "IV Mostra de Atividades de Pesquisa (IV MAP) · UNISANTOS" },
    { year: 2024, name: "III Mostra de Atividades de Pesquisa (III MAP) · UNISANTOS" },
    { year: 2024, name: "XVII Maratona de Programação Santo Scuderi" },
    { year: 2023, name: "XVIII EXATEC · Encontro de Ciências Exatas e Tecnologia" },
    { year: 2023, name: "II Mostra de Atividades de Pesquisa (II MAP) · UNISANTOS" },
    { year: 2023, name: "Olimpíada Brasileira de Informática (OBI)" },
    { year: 2023, name: "XVI Maratona de Programação Santo Scuderi" },
    { year: 2023, name: "Oficinas de iniciação à pesquisa · UNISANTOS (5)" },
];
