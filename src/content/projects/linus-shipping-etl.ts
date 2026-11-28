import type { Project } from "../types";

export const linusShippingEtl: Project = {
    slug: "linus-shipping-etl",
    title: { pt: "ETL de custo e rastreio de fretes", en: "Shipping cost and tracking ETL" },
    summary: {
        pt: "Eventos de transportadora chegando ao BigQuery conforme acontecem.",
        en: "Carrier events landing in BigQuery as they happen.",
    },
    kind: "professional",
    category: "data",
    type: { pt: "ETL orientado a eventos", en: "Event-driven ETL" },
    org: "Linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-08", end: null },
    status: "production",
    visibility: "private",
    stack: ["Pub/Sub", "Cloud Run", "BigQuery", "Secret Manager"],
    problem: {
        pt: "Custo de frete e status de entrega ficavam presos no painel da plataforma de logística, sem cruzar com os pedidos.",
        en: "Shipping cost and delivery status were stuck in the logistics platform’s panel, never joined with orders.",
    },
    approach: {
        pt: "Cada webhook da plataforma de logística entra por Pub/Sub e vira uma consulta à API num worker do Cloud Run. Frete cobrado, frete pago à transportadora, volumes e histórico de rastreio chegam ao warehouse ao lado dos pedidos.",
        en: "Every webhook from the logistics platform arrives through Pub/Sub and becomes an API lookup in a Cloud Run worker. Freight charged, freight paid to the carrier, volumes and tracking history land in the warehouse next to the orders.",
    },
    related: ["linus-data-warehouse", "linus-accounting-close"],
};
