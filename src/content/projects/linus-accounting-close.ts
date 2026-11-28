import type { Project } from "../types";

export const linusAccountingClose: Project = {
    slug: "linus-accounting-close",
    title: { pt: "Fechamento fiscal automático", en: "Automatic tax close" },
    summary: {
        pt: "Planilhas fiscais geradas e entregues sozinhas, todo mês.",
        en: "Tax spreadsheets generated and delivered on their own, every month.",
    },
    kind: "professional",
    category: "automation",
    type: { pt: "Jobs agendados", en: "Scheduled jobs" },
    org: "Linus",
    company: "linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-05", end: null },
    status: "production",
    visibility: "private",
    stack: ["Python", "Cloud Run", "BigQuery", "Drive API", "GCP"],
    visual: {
        kind: "pipeline",
        columns: [["BigQuery"], ["Scheduler", "4 jobs"], ["XLSX", "XML"], ["Drive", "Email"]],
        highlight: "4 jobs",
    },
    metrics: [{ value: "4", label: { pt: "jobs agendados", en: "scheduled jobs" } }],
    problem: {
        pt: "Todo mês alguém montava à mão os relatórios da contabilidade.",
        en: "Every month someone assembled the accountants’ reports by hand.",
    },
    approach: {
        pt: "Jobs no Cloud Run leem o warehouse e entregam planilhas e XMLs por e-mail e no Drive.",
        en: "Cloud Run jobs read the warehouse and deliver spreadsheets and XMLs by email and Drive.",
    },
    related: ["linus-data-warehouse"],
};
