import type { Project } from "../types";

export const legalDataPlatform: Project = {
    slug: "legal-data-platform",
    title: { pt: "Plataforma de dados jurídicos", en: "Legal data platform" },
    summary: {
        pt: "Diário Oficial coletado sozinho e marcos processuais detectados automaticamente.",
        en: "The Official Gazette collected on its own and case milestones detected automatically.",
    },
    kind: "professional",
    category: "data",
    type: "Data platform",
    org: "CP Legal Claims",
    company: "cp-legal-claims",
    role: { pt: "Engenheiro de Dados Júnior", en: "Junior Data Engineer" },
    period: { start: "2024-12", end: "2025-12" },
    status: "done",
    visibility: "nda",
    stack: ["Python", "AWS", "MongoDB", "BigQuery", "SQL"],
    visual: {
        kind: "pipeline",
        columns: [["Diário Oficial"], ["Lambda", "S3"], ["MongoDB", "rules"], ["BigQuery"]],
        highlight: "rules",
    },
    metrics: [{ value: "70%", label: { pt: "análise mais rápida", en: "faster analysis" } }],
    problem: {
        pt: "Publicações jurídicas lidas à mão, todo dia.",
        en: "Legal publications read by hand, every day.",
    },
    approach: {
        pt: "Coleta serverless, parsing do texto e regras que detectam trânsito em julgado, prazos e valores.",
        en: "Serverless collection, text parsing and rules that detect final judgments, deadlines and amounts.",
    },
    related: ["crm-dbt-data-vault"],
};

export const crmDbtDataVault: Project = {
    slug: "crm-dbt-data-vault",
    title: { pt: "CRM com dbt e Data Vault", en: "CRM with dbt and Data Vault" },
    summary: {
        pt: "Dados do HubSpot modelados com histórico, testes de qualidade e alertas.",
        en: "HubSpot data modeled with history, quality tests and alerts.",
    },
    kind: "professional",
    category: "data",
    type: "Analytics engineering",
    org: "CP Legal Claims",
    company: "cp-legal-claims",
    role: { pt: "Engenheiro de Dados Júnior", en: "Junior Data Engineer" },
    period: { start: "2024-12", end: "2025-12" },
    status: "done",
    visibility: "nda",
    stack: ["dbt", "SQL", "BigQuery", "Python", "Power BI"],
    visual: {
        kind: "pipeline",
        columns: [["HubSpot"], ["Python ETL"], ["hubs", "links", "sats"], ["Power BI", "alerts"]],
        highlight: "links",
    },
    metrics: [{ value: "~16 h", label: { pt: "poupadas por semana", en: "saved per week" } }],
    problem: {
        pt: "Métricas comerciais divergentes e retrabalho no CRM.",
        en: "Diverging sales metrics and rework in the CRM.",
    },
    approach: {
        pt: "ETL da API do HubSpot, modelagem Data Vault em dbt e alertas de divergência por e-mail.",
        en: "ETL from the HubSpot API, Data Vault modeling in dbt and email alerts for divergences.",
    },
    related: ["legal-data-platform"],
};

export const lecexFreightAnalytics: Project = {
    slug: "lecex-freight-analytics",
    title: { pt: "Inteligência de frete marítimo", en: "Ocean freight intelligence" },
    summary: {
        pt: "Scraping automático de fretes e dashboards que cortaram custos com armadores.",
        en: "Automatic freight scraping and dashboards that cut carrier costs.",
    },
    kind: "professional",
    category: "analytics",
    type: "Scraping · BI",
    org: "Lecex Brasil",
    company: "lecex",
    role: { pt: "Analista de Dados Júnior", en: "Junior Data Analyst" },
    period: { start: "2023-01", end: "2024-03" },
    status: "done",
    visibility: "nda",
    stack: ["Python", "SQL", "Power BI", "PostgreSQL"],
    visual: { kind: "dashboard" },
    metrics: [
        { value: "−22%", label: { pt: "gasto com armadores", en: "carrier costs" } },
        { value: "20 h", label: { pt: "poupadas por semana", en: "saved per week" } },
    ],
    problem: {
        pt: "Fretes coletados e comparados manualmente.",
        en: "Freight rates collected and compared by hand.",
    },
    approach: {
        pt: "Scraping completo dos fretes, base consolidada em SQL e dashboards em Power BI.",
        en: "Full freight scraping, a consolidated SQL base and Power BI dashboards.",
    },
};
