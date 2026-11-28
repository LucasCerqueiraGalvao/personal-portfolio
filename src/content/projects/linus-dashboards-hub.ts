import type { Project } from "../types";

export const linusDashboardsHub: Project = {
    slug: "linus-dashboards-hub",
    title: { pt: "Hub de dashboards", en: "Dashboards hub" },
    summary: {
        pt: "BI self-service com login Google, lendo direto do warehouse.",
        en: "Self-service BI with Google sign-in, reading straight from the warehouse.",
    },
    intro: {
        pt: "Um único site onde a empresa acompanha metas de vendas, faturamento e vendas por produto. Quem tem conta Google da empresa entra, e publicar um painel novo não exige montar infraestrutura do zero.",
        en: "One site where the company follows sales targets, invoicing and sales by product. Anyone with a company Google account can sign in, and publishing a new dashboard doesn’t mean building infrastructure from scratch.",
    },
    kind: "professional",
    category: "analytics",
    type: { pt: "BI self-service", en: "Self-service BI" },
    org: "Linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-07", end: null },
    status: "production",
    visibility: "private",
    stack: ["Streamlit", "Cloud Run", "BigQuery", "Google OAuth"],
    cardNote: "Streamlit · Cloud Run",
    problem: {
        pt: "Os indicadores estavam espalhados entre planilhas e exportações manuais, cada uma com uma data de corte diferente.",
        en: "Metrics were scattered across spreadsheets and manual exports, each with a different cut-off date.",
    },
    approach: {
        pt: "Um app Streamlit no Cloud Run, com staging e produção, login Google por domínio e um snapshot diário às 04h30 para os painéis abrirem rápido. Tudo lê a mesma visão de faturamento do warehouse.",
        en: "A Streamlit app on Cloud Run with staging and production, domain-wide Google sign-in, and a daily 04:30 snapshot so dashboards open fast. Everything reads the warehouse’s single invoicing view.",
    },
    related: ["linus-data-warehouse"],
    featured: false,
};
