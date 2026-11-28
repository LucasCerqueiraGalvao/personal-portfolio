import type { Project } from "../types";

export const omieLuftIntegration: Project = {
    slug: "omie-luft-integration",
    title: { pt: "Do ERP ao armazém, com nota fiscal", en: "ERP to warehouse, invoice included" },
    summary: {
        pt: "Pedidos vão do Omie ao WMS e voltam com a NF-e emitida.",
        en: "Orders go from Omie to the WMS and come back with the NF-e issued.",
    },
    kind: "professional",
    category: "automation",
    type: { pt: "Integração", en: "Integration" },
    org: "Linus",
    company: "linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-05", end: null },
    status: "production",
    visibility: "private",
    stack: ["Python", "Cloud Run", "Cloud Tasks", "Firestore", "GCP"],
    visual: {
        kind: "pipeline",
        columns: [["Omie", "LUFT WMS"], ["webhooks", "Cloud Tasks"], ["Cloud Run", "Firestore"], ["WMS order", "NF-e"]],
        highlight: "NF-e",
    },
    problem: {
        pt: "Pedidos eram repassados ao armazém à mão.",
        en: "Orders were handed to the warehouse by hand.",
    },
    approach: {
        pt: "Webhooks entram numa fila; um serviço guarda o estado de cada pedido, ajusta o documento e emite a nota.",
        en: "Webhooks land in a queue; a service keeps each order’s state, adjusts the document and issues the invoice.",
    },
    impact: {
        pt: "Sem agenda e sem copiar e colar: roda a cada evento.",
        en: "No schedule and no copy-paste: it runs on every event.",
    },
    related: ["linus-data-warehouse", "linus-shipping-etl"],
    featured: true,
};
