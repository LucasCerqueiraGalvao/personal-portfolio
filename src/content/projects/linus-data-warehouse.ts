import type { Project } from "../types";

export const linusDataWarehouse: Project = {
    slug: "linus-data-warehouse",
    title: {
        pt: "Uma só verdade de receita para seis filiais de ERP",
        en: "One revenue truth across six ERP branches",
    },
    summary: {
        pt: "O data warehouse da empresa no BigQuery, construído como código.",
        en: "The company’s BigQuery warehouse, built as code.",
    },
    intro: {
        pt: "A Linus vende por seis filiais no Omie, um ERP mais antigo e vários marketplaces. O data warehouse transforma tudo isso numa única visão de receita, lida pela contabilidade, pelos dashboards e pela logística.",
        en: "Linus sells through six Omie branches, an older ERP and several marketplaces. The data warehouse turns all of it into one revenue view that accounting, dashboards and logistics read from.",
    },
    kind: "professional",
    category: "data",
    type: { pt: "Data warehouse", en: "Data warehouse" },
    org: "Linus",
    role: { pt: "Engenheiro de Dados", en: "Data Engineer" },
    period: { start: "2026-03", end: null },
    status: "production",
    visibility: "private",
    stack: ["BigQuery", "SQL", "Cloud Run", "Pub/Sub", "Python"],
    cardNote: "20 datasets",
    facts: [
        { label: { pt: "Organização", en: "Organization" }, value: "Linus" },
        { label: { pt: "Papel", en: "Role" }, value: { pt: "Engenheiro de Dados", en: "Data Engineer" } },
        { label: { pt: "Período", en: "Period" }, value: { pt: "mar 2026 → agora", en: "mar 2026 → now" }, mono: true },
        { label: { pt: "Roda em", en: "Runs on" }, value: "BigQuery · Cloud Run · GCP" },
        {
            label: { pt: "Usado por", en: "Used by" },
            value: { pt: "Contabilidade · BI · Logística", en: "Accounting · BI · Logistics" },
        },
    ],
    metrics: [
        { value: "20", label: { pt: "datasets, definidos como código", en: "datasets, defined as code" } },
        { value: "6", label: { pt: "filiais do Omie unificadas", en: "Omie branches unified" } },
        { value: "1", label: { pt: "visão de receita para a empresa toda", en: "revenue view for the whole company" } },
        { value: "2×", label: { pt: "cargas do ERP por dia, frete em tempo real", en: "ERP loads a day, shipping in real time" } },
    ],
    architecture: {
        columns: [
            {
                label: { pt: "Fontes", en: "Sources" },
                nodes: [
                    { label: { pt: "Omie ERP · 6 filiais", en: "Omie ERP · 6 branches" } },
                    { label: "Tiny ERP" },
                    { label: "Shopify · marketplaces" },
                    { label: "Intelipost · LUFT WMS" },
                ],
            },
            {
                label: { pt: "Ingestão", en: "Ingestion" },
                nodes: [
                    { label: { pt: "Conector gerenciado · 00h e 12h", en: "Managed connector · 00:00 and 12:00" } },
                    { label: { pt: "Marketplaces · 00h e 12h", en: "Marketplaces · 00:00 and 12:00" } },
                    { label: { pt: "Webhooks → Pub/Sub · contínuo", en: "Webhooks → Pub/Sub · continuous" } },
                ],
            },
            {
                label: "BigQuery",
                nodes: [
                    { label: "raw · bronze" },
                    { label: { pt: "silver · limpo por fonte", en: "silver · cleaned per source" } },
                    { label: { pt: "visão unificada de receita", en: "unified revenue view" }, highlight: true },
                ],
            },
            {
                label: { pt: "Consumidores", en: "Consumers" },
                nodes: [
                    { label: { pt: "Hub de dashboards", en: "Dashboards hub" } },
                    { label: { pt: "Fechamento fiscal mensal", en: "Monthly tax close" } },
                    { label: { pt: "Logística e CX · “esse pedido já tem nota?”", en: "Logistics and CX · “is this order invoiced?”" } },
                ],
            },
        ],
        caption: {
            pt: "Arquitetura simplificada. Todo consumidor lê a mesma visão de receita, então os números batem.",
            en: "Simplified architecture. Every consumer reads the same revenue view, so the numbers agree.",
        },
    },
    problem: {
        pt: "Cada filial, ERP e marketplace reportava receita do seu jeito. Contabilidade, vendas e logística tinham números diferentes para o mesmo mês.",
        en: "Each branch, ERP and marketplace reported revenue its own way. Accounting, sales and logistics each had a different number for the same month.",
    },
    approach: {
        pt: "O warehouse é código: datasets e views vivem num repositório, com catálogo, e passam por revisão como software. Cada fonte é limpa separadamente e depois unida numa única visão de faturamento, recalculada a cada consulta.",
        en: "The warehouse is code: datasets and views live in a repository with a catalog and are reviewed like software. Each source is cleaned on its own, then merged into one invoicing view that recomputes on every query.",
    },
    impact: {
        pt: "Um número por mês, compartilhado por todos os times, com conciliação sobre centenas de milhares de registros operacionais e fiscais.",
        en: "One number per month, shared by every team, reconciled across hundreds of thousands of operational and fiscal records.",
    },
    related: ["linus-dashboards-hub", "omie-luft-integration", "linus-shipping-etl", "linus-accounting-close"],
    featured: true,
};
