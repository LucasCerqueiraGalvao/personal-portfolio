import type { Project } from "../types";

export const freightQuoteScrapers: Project = {
    slug: "freight-quote-scrapers",
    title: { pt: "Cotações de frete, toda manhã", en: "Freight quotes, every morning" },
    summary: {
        pt: "Scrapers diários de vários armadores, com comparação entre eles.",
        en: "Daily multi-carrier scrapers with carrier comparison.",
    },
    kind: "professional",
    category: "data",
    type: { pt: "Scrapers", en: "Scrapers" },
    org: "Excel Santos",
    role: { pt: "Engenheiro de Dados (consultoria)", en: "Data Engineer (consulting)" },
    period: { start: "2025", end: "2026" },
    status: "done",
    // Code stays unlinked until the repository README is cleaned of client details.
    visibility: "nda",
    stack: ["Python", "Playwright", "SharePoint", "Power BI"],
    cardNote: "Playwright · SharePoint",
    problem: {
        pt: "Cotar frete marítimo significava abrir o site de cada armador, todo dia, e copiar os valores numa planilha.",
        en: "Quoting ocean freight meant opening each carrier’s website every day and copying the prices into a spreadsheet.",
    },
    approach: {
        pt: "Um scraper por armador (Maersk, CMA CGM, MSC e ONE) em Playwright, rodando toda manhã e consolidando as cotações numa base única no SharePoint, lida pelo Power BI.",
        en: "One Playwright scraper per carrier (Maersk, CMA CGM, MSC and ONE), running every morning and consolidating quotes into a single SharePoint dataset read by Power BI.",
    },
    related: ["documents-reader"],
    featured: true,
};
