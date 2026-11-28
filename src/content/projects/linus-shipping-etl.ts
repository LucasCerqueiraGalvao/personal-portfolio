import type { Project } from "../types";

export const linusShippingEtl: Project = {
    slug: "linus-shipping-etl",
    title: { pt: "Frete e rastreio em tempo real", en: "Shipping and tracking in real time" },
    summary: {
        pt: "Eventos da transportadora chegando ao BigQuery conforme acontecem.",
        en: "Carrier events landing in BigQuery as they happen.",
    },
    kind: "professional",
    category: "data",
    type: { pt: "ETL orientado a eventos", en: "Event-driven ETL" },
    org: "Linus",
    company: "linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-08", end: null },
    status: "production",
    visibility: "private",
    stack: ["Python", "Pub/Sub", "Cloud Run", "BigQuery", "GCP"],
    visual: {
        kind: "pipeline",
        columns: [["Intelipost"], ["webhook", "Pub/Sub"], ["worker"], ["BigQuery"]],
        highlight: "BigQuery",
    },
    problem: {
        pt: "Custo de frete e status de entrega presos no painel da plataforma.",
        en: "Shipping cost and delivery status stuck in the platform’s panel.",
    },
    approach: {
        pt: "Cada webhook vira uma consulta à API e grava frete, volumes e rastreio ao lado do pedido.",
        en: "Every webhook becomes an API lookup that writes freight, volumes and tracking next to the order.",
    },
    related: ["linus-data-warehouse", "linus-accounting-close"],
};
