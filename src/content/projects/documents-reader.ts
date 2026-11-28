import type { Project } from "../types";

export const documentsReader: Project = {
    slug: "documents-reader",
    title: { pt: "Leitor de documentos de importação", en: "Import documents reader" },
    summary: {
        pt: "OCR e LLM em cinco etapas, conferindo os documentos entre si.",
        en: "OCR and LLM in five stages, checking documents against each other.",
    },
    kind: "professional",
    category: "automation",
    type: { pt: "Pipeline de documentos", en: "Document pipeline" },
    org: "Excel Santos",
    company: "excel-santos",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2025", end: "2026" },
    status: "done",
    visibility: "public",
    stack: ["Python", "OCR", "OpenAI API", "Flask", "Electron"],
    visual: {
        kind: "terminal",
        lines: ["$ reader run ./shipment", "  ocr ......... ok", "  classify .... invoice · BL · packing", "  extract ..... fields", "  cross-check . mismatches flagged", "✓ report.xlsx"],
    },
    problem: {
        pt: "Conferir fatura, packing list e BL era olhar PDF por PDF.",
        en: "Checking invoice, packing list and BL meant reading PDF after PDF.",
    },
    approach: {
        pt: "OCR, classificação, extração por LLM e regras cruzadas, como CLI, API e app desktop.",
        en: "OCR, classification, LLM extraction and cross-rules, as a CLI, an API and a desktop app.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/documents-reader" },
    related: ["freight-quote-scrapers"],
    featured: true,
};
