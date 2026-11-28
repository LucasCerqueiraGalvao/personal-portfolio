import type { EducationItem } from "./types";

export const education: EducationItem[] = [
    {
        id: "masters",
        period: { pt: "conclusão dez 2028", en: "completion dec 2028" },
        title: {
            pt: "Mestrado · redes neurais para reconstrução sísmica",
            en: "Master’s · neural networks for seismic reconstruction",
        },
        school: "UNIFESP",
        note: {
            pt: "Reconstrução conjunta de modelos de velocidade e fator de qualidade Q em meios viscoacústicos por rede neural convolucional.",
            en: "Joint reconstruction of velocity and quality-factor Q models in viscoacoustic media with a convolutional neural network.",
        },
        current: true,
    },
    {
        id: "usp-esalq-mba",
        period: { pt: "conclusão nov 2028", en: "completion nov 2028" },
        title: { pt: "MBA em Engenharia de Software", en: "MBA in Software Engineering" },
        school: "USP/Esalq",
        current: true,
    },
    {
        id: "unisantos-cs",
        period: { pt: "2023 → jun 2026", en: "2023 → jun 2026" },
        title: { pt: "Bacharelado em Ciência da Computação", en: "BSc Computer Science" },
        school: "Universidade Católica de Santos (UNISANTOS)",
    },
    {
        id: "usp-physics",
        period: "2019 → 2023",
        title: { pt: "Física · não concluído", en: "Physics · not completed" },
        school: "Universidade de São Paulo (USP)",
    },
];
