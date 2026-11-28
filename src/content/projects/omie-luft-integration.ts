import type { Project } from "../types";

export const omieLuftIntegration: Project = {
    slug: "omie-luft-integration",
    title: { pt: "Do ERP ao armazém, com nota fiscal", en: "ERP to warehouse, invoice included" },
    summary: {
        pt: "Integração orientada a eventos entre Omie e LUFT WMS, com emissão de NF-e.",
        en: "Event-driven Omie ↔ LUFT WMS integration with NF-e issuing.",
    },
    intro: {
        pt: "Quando um pedido ou remessa fica pronto no Omie, ele vai para o WMS do operador logístico. Quando a separação termina, o documento no Omie é ajustado ao que foi separado, a NF-e é emitida e o XML volta para o armazém. Ninguém copia e cola nada.",
        en: "When an order or shipment is ready in Omie, it goes to the logistics operator’s WMS. When picking is done, the Omie document is adjusted to what was actually picked, the NF-e is issued and the XML goes back to the warehouse. Nobody copies and pastes anything.",
    },
    kind: "professional",
    category: "automation",
    type: { pt: "Integração", en: "Integration" },
    org: "Linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-05", end: null },
    status: "production",
    visibility: "private",
    stack: ["Python", "Cloud Run", "Cloud Tasks", "Firestore", "Webhooks"],
    cardNote: "webhooks · Cloud Tasks",
    architecture: {
        columns: [
            { label: { pt: "Eventos", en: "Events" }, nodes: [{ label: "Omie ERP · webhooks" }, { label: "LUFT WMS · webhooks" }] },
            {
                label: { pt: "Fila", en: "Queue" },
                nodes: [{ label: "Cloud Tasks" }, { label: { pt: "reagenda de segundos a horas", en: "reschedules from seconds to hours" } }],
            },
            {
                label: { pt: "Serviço", en: "Service" },
                nodes: [
                    { label: "Cloud Run API" },
                    { label: { pt: "estado do pedido · Firestore", en: "order state · Firestore" }, highlight: true },
                ],
            },
            {
                label: { pt: "Destino", en: "Target" },
                nodes: [{ label: { pt: "pedido e remessa → WMS", en: "order and shipment → WMS" } }, { label: { pt: "NF-e emitida · XML de volta", en: "NF-e issued · XML returned" } }],
            },
        ],
        caption: {
            pt: "Arquitetura simplificada. Sem agenda: tudo roda a cada webhook, e o que precisa esperar volta para a fila.",
            en: "Simplified architecture. No schedule: everything runs on each webhook, and whatever has to wait goes back on the queue.",
        },
    },
    problem: {
        pt: "Pedidos eram repassados ao armazém manualmente, e a nota fiscal dependia de alguém lembrar de emitir.",
        en: "Orders were handed to the warehouse by hand, and invoicing depended on someone remembering to issue it.",
    },
    approach: {
        pt: "Webhooks do Omie e do WMS entram numa fila do Cloud Tasks; um serviço no Cloud Run guarda o estado de cada pedido no Firestore, ajusta o documento, emite a NF-e e devolve o XML.",
        en: "Omie and WMS webhooks land in a Cloud Tasks queue; a Cloud Run service keeps each order’s state in Firestore, adjusts the document, issues the NF-e and sends the XML back.",
    },
    related: ["linus-data-warehouse", "linus-shipping-etl"],
    featured: true,
};
