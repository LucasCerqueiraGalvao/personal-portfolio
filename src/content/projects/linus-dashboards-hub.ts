import type { Project } from "../types";

export const linusDashboardsHub: Project = {
    slug: "linus-dashboards-hub",
    title: { pt: "Hub de dashboards", en: "Dashboards hub" },
    summary: {
        pt: "BI self-service com login Google, lendo direto do warehouse.",
        en: "Self-service BI with Google sign-in, straight from the warehouse.",
    },
    kind: "professional",
    category: "analytics",
    type: "Self-service BI",
    org: "Linus",
    company: "linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-07", end: null },
    status: "production",
    visibility: "private",
    stack: ["Streamlit", "Python", "BigQuery", "Cloud Run", "GCP"],
    visual: { kind: "dashboard" },
    problem: {
        pt: "Indicadores espalhados em planilhas, cada uma com uma data de corte.",
        en: "Metrics scattered across spreadsheets, each with its own cut-off.",
    },
    approach: {
        pt: "Um site Streamlit no Cloud Run com login por domínio e snapshot diário às 04h30.",
        en: "A Streamlit site on Cloud Run with domain sign-in and a daily 04:30 snapshot.",
    },
    impact: {
        pt: "Metas, faturamento e vendas por produto num só lugar.",
        en: "Targets, invoicing and sales by product in one place.",
    },
    related: ["linus-data-warehouse"],
};
