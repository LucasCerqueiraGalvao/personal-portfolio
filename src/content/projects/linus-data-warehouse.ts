import type { Project } from "../types";

export const linusDataWarehouse: Project = {
    slug: "linus-data-warehouse",
    title: { pt: "Uma só verdade de receita", en: "One revenue truth" },
    summary: {
        pt: "O data warehouse da empresa no BigQuery, construído como código.",
        en: "The company’s BigQuery warehouse, built as code.",
    },
    kind: "professional",
    category: "data",
    type: "Data warehouse",
    org: "Linus",
    company: "linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-03", end: null },
    status: "production",
    visibility: "private",
    stack: ["BigQuery", "SQL", "Python", "Pub/Sub", "GCP"],
    visual: {
        kind: "pipeline",
        columns: [
            ["Omie ×6", "Tiny ERP", "Shopify", "Intelipost"],
            ["Connector", "Pub/Sub"],
            ["raw", "silver", "revenue"],
            ["BI", "Accounting", "Logistics"],
        ],
        highlight: "revenue",
    },
    metrics: [
        { value: "20", label: "datasets" },
        { value: "6", label: { pt: "filiais unificadas", en: "branches unified" } },
        { value: "1", label: { pt: "visão de receita", en: "revenue view" } },
    ],
    problem: {
        pt: "Cada filial, ERP e marketplace reportava receita do seu jeito.",
        en: "Each branch, ERP and marketplace reported revenue its own way.",
    },
    approach: {
        pt: "Datasets e views versionados e revisados como software; cada fonte é limpa e unida numa única visão.",
        en: "Datasets and views versioned and reviewed like software; each source is cleaned and merged into one view.",
    },
    impact: {
        pt: "Contabilidade, BI e logística leem o mesmo número.",
        en: "Accounting, BI and logistics read the same number.",
    },
    related: ["linus-dashboards-hub", "omie-luft-integration", "linus-shipping-etl", "linus-accounting-close"],
    featured: true,
};
