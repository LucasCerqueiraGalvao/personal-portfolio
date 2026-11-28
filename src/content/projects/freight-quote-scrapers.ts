import type { Project } from "../types";

export const freightQuoteScrapers: Project = {
    slug: "freight-quote-scrapers",
    title: { pt: "Cotações de frete, toda manhã", en: "Freight quotes, every morning" },
    summary: {
        pt: "Scrapers diários de quatro armadores, comparados lado a lado.",
        en: "Daily scrapers for four carriers, compared side by side.",
    },
    kind: "professional",
    category: "data",
    type: "Scraping",
    org: "Excel Santos",
    company: "excel-santos",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2025", end: "2026" },
    status: "done",
    // Code stays unlinked until the repository README is cleaned of client details.
    visibility: "nda",
    stack: ["Python", "Playwright", "SharePoint", "Power BI"],
    visual: {
        kind: "pipeline",
        columns: [["Maersk", "CMA CGM", "MSC", "ONE"], ["Playwright"], ["SharePoint"], ["Power BI"]],
        highlight: "Playwright",
    },
    problem: {
        pt: "Cotar frete era abrir o site de cada armador, todo dia.",
        en: "Quoting freight meant opening every carrier’s site, every day.",
    },
    approach: {
        pt: "Um scraper por armador roda toda manhã e consolida tudo numa base lida pelo Power BI.",
        en: "One scraper per carrier runs every morning and consolidates everything for Power BI.",
    },
    related: ["documents-reader"],
    featured: true,
};
