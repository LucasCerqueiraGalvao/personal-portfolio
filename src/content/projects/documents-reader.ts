import type { Project } from "../types";

export const documentsReader: Project = {
    slug: "documents-reader",
    title: { pt: "Lendo documentos de importação, em cinco etapas", en: "Reading import documents, five stages deep" },
    summary: {
        pt: "OCR e extração com LLM, com conferência cruzada entre documentos.",
        en: "OCR and LLM extraction with cross-document checks.",
    },
    intro: {
        pt: "Uma importação traz fatura, packing list, conhecimento de embarque e mais, e os números precisam bater entre todos eles. O pipeline lê cada documento, extrai os campos e aponta onde eles discordam.",
        en: "An import comes with an invoice, a packing list, a bill of lading and more, and the numbers have to agree across all of them. The pipeline reads each document, extracts the fields and points out where they disagree.",
    },
    kind: "professional",
    category: "automation",
    type: { pt: "Pipeline de documentos", en: "Document pipeline" },
    org: "Excel Santos",
    role: { pt: "Engenheiro de Dados (consultoria)", en: "Data Engineer (consulting)" },
    period: { start: "2025", end: "2026" },
    status: "done",
    visibility: "public",
    stack: ["Python", "OCR", "OpenAI API", "Flask", "Electron"],
    cardNote: { pt: "CLI · API · app desktop", en: "CLI · API · desktop app" },
    architecture: {
        columns: [
            { label: "1 · OCR", nodes: [{ label: { pt: "PDF e imagem → texto", en: "PDF and image → text" } }] },
            { label: { pt: "2 · Classificação", en: "2 · Classify" }, nodes: [{ label: { pt: "tipo de documento", en: "document type" } }] },
            { label: { pt: "3 · Extração", en: "3 · Extract" }, nodes: [{ label: { pt: "campos via LLM", en: "fields via LLM" } }] },
            {
                label: { pt: "4 · Conferência", en: "4 · Cross-check" },
                nodes: [{ label: { pt: "regras entre documentos", en: "rules across documents" }, highlight: true }],
            },
            { label: { pt: "5 · Saída", en: "5 · Output" }, nodes: [{ label: "CLI · API · desktop" }] },
        ],
        caption: {
            pt: "Cada etapa grava o seu resultado, então dá para auditar onde um campo foi lido errado.",
            en: "Every stage saves its output, so you can audit where a field was misread.",
        },
    },
    problem: {
        pt: "A conferência documental era feita olhando PDF por PDF, campo por campo.",
        en: "Document review meant reading PDF after PDF, field by field.",
    },
    approach: {
        pt: "Cinco etapas independentes, do OCR à conferência cruzada, expostas como CLI, API Flask e um app desktop em Electron para quem não usa terminal.",
        en: "Five independent stages, from OCR to cross-checks, exposed as a CLI, a Flask API and an Electron desktop app for people who don’t use a terminal.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/documents-reader" },
    related: ["freight-quote-scrapers"],
    featured: true,
};
