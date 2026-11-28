import type { EducationItem } from "./types";

export const education: EducationItem[] = [
    {
        id: "masters",
        period: { pt: "em preparação", en: "in preparation" },
        title: {
            pt: "Mestrado · redes neurais e imageamento sísmico para armazenamento de CO₂",
            en: "Master’s · neural networks and seismic imaging for CO₂ storage",
        },
        school: { pt: "Grupo de pesquisa FAPESP", en: "FAPESP research group" },
        note: {
            pt: "Geração de modelos integrada a Full Waveform Inversion (FWI) para prever alvos de armazenamento geológico de CO₂.",
            en: "Model generation integrated with Full Waveform Inversion (FWI) to predict geological CO₂ storage targets.",
        },
        current: true,
    },
    {
        id: "unisantos-cs",
        period: { pt: "2023 → dez 2026", en: "2023 → dec 2026" },
        title: { pt: "Bacharelado em Ciência da Computação", en: "BSc Computer Science" },
        school: "Universidade Católica de Santos (UNISANTOS)",
        current: true,
    },
    {
        id: "fatec-ads",
        period: { pt: "2024 → dez 2026", en: "2024 → dec 2026" },
        title: {
            pt: "Tecnologia em Análise e Desenvolvimento de Sistemas",
            en: "Systems Analysis and Development",
        },
        school: "FATEC Baixada Santista Rubens Lara",
        current: true,
    },
    {
        id: "usp-physics",
        period: "2019 → 2023",
        title: { pt: "Física · não concluído", en: "Physics · not completed" },
        school: "Universidade de São Paulo (USP)",
    },
];
