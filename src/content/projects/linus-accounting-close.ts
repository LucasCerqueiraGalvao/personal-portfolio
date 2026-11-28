import type { Project } from "../types";

export const linusAccountingClose: Project = {
    slug: "linus-accounting-close",
    title: { pt: "Fechamento mensal para a contabilidade", en: "Monthly close for the accountants" },
    summary: {
        pt: "Relatórios fiscais gerados e publicados sozinhos, todo mês.",
        en: "Tax reports generated and delivered on their own, every month.",
    },
    kind: "professional",
    category: "automation",
    type: { pt: "Jobs agendados", en: "Scheduled jobs" },
    org: "Linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-05", end: null },
    status: "production",
    visibility: "private",
    stack: ["Cloud Run Jobs", "Cloud Scheduler", "BigQuery", "Drive API"],
    problem: {
        pt: "Todo mês alguém montava à mão os relatórios que o escritório de contabilidade precisava.",
        en: "Every month someone assembled by hand the reports the accounting firm needed.",
    },
    approach: {
        pt: "Quatro Cloud Run Jobs agendados leem o warehouse, geram as planilhas fiscais do fechamento e o relatório mensal de vendas de Compras, e entregam por e-mail e no Google Drive. Também copiam os XMLs das notas de marketplace, que não existem no ERP.",
        en: "Four scheduled Cloud Run Jobs read the warehouse, build the tax spreadsheets for the close and Purchasing’s monthly sales report, and deliver them by email and Google Drive. They also copy marketplace invoice XMLs, which don’t exist in the ERP.",
    },
    related: ["linus-data-warehouse"],
};
