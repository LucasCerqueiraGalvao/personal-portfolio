import type { Lang, Localized, Metric, MonthDate, Text } from "./types";

export type ExperienceRole = {
    title: Localized;
    start: MonthDate;
    end: MonthDate | null;
    /** One or two sentences shown on the timeline. */
    summary: Localized;
    /** Detailed achievements, one per line. Shown on demand. */
    highlights: Localized;
};

export type ExperienceCompany = {
    slug: string;
    name: string;
    website: string;
    place: Text;
    roles: ExperienceRole[];
    metrics: Metric[];
    stack: string[];
};

const experiencesSeed: ExperienceCompany[] = [
    {
        slug: "linus",
        name: "Linus",
        website: "https://www.uselinus.com.br",
        place: { pt: "São Paulo · híbrido", en: "São Paulo · hybrid" },
        roles: [
            {
                title: { pt: "Engenheiro de Dados", en: "Data Engineer" },
                start: "2026-01",
                end: null,
                summary: {
                    pt: "ETL e ELT de Shopify, Omie e Tiny para o BigQuery. Camadas analíticas em SQL, dashboards de BI e APIs e automações em Docker na GCP.",
                    en: "ETL and ELT from Shopify, Omie and Tiny into BigQuery. SQL analytics layers, BI dashboards, and APIs and automations in Docker on GCP.",
                },
                highlights: {
                    pt: "Desenvolvi pipelines ETL/ELT para integrar dados de plataformas como Shopify, Omie e Tiny ERP, usando Python e BigQuery, aumentando a confiabilidade e disponibilidade dos dados para análise.\nModelei camadas analíticas no BigQuery com SQL, garantindo reporting confiável para as áreas de negócio.\nConstruí dashboards estratégicos para vendas, marketing e operações em ferramentas de BI, acelerando o acompanhamento de KPIs e a tomada de decisão.\nRealizei deploy de APIs e automações com Docker na GCP, padronizando a entrega e estabilidade dos serviços de dados.",
                    en: "Developed ETL/ELT pipelines to integrate data from platforms such as Shopify, Omie, and Tiny ERP using Python and BigQuery, increasing data reliability and availability for analytics.\nModeled analytical layers in BigQuery with SQL, ensuring reliable reporting for business areas.\nBuilt strategic dashboards for sales, marketing, and operations in BI tools, accelerating KPI tracking and decision-making.\nDeployed APIs and automations with Docker on GCP, standardizing delivery and stability of data services.",
                },
            },
        ],
        metrics: [{ value: "20", label: { pt: "datasets no warehouse", en: "datasets in the warehouse" } }],
        stack: ["BigQuery", "Cloud Run", "Pub/Sub", "Python", "SQL"],
    },
    {
        slug: "excel-santos",
        name: "Excel Santos",
        website: "https://excelsantos.com.br",
        place: { pt: "Remoto · consultoria", en: "Remote · consulting" },
        roles: [
            {
                title: { pt: "Engenheiro de Dados", en: "Data Engineer" },
                start: "2025-09",
                end: "2026-03",
                summary: {
                    pt: "Scrapers de cotação de frete para quatro armadores com Playwright, Power BI sobre SharePoint e Salesforce, e extração de documentos de importação com LLM.",
                    en: "Freight-quote scrapers for four carriers with Playwright, Power BI on SharePoint and Salesforce, and import-document extraction with an LLM.",
                },
                highlights: {
                    pt: "Automatizei o scraping de cotações de frete marítimo (Maersk, CMA, MSC e ONE) usando Python e Playwright, centralizando dados de cotação para análise e comparação operacional.\nCriei pipelines de dados e dashboards no Power BI integrados ao SharePoint e Salesforce, usando Python e SQL, melhorando a visibilidade de indicadores comerciais e operacionais.\nModelei e analisei dados logísticos e financeiros para KPIs operacionais e comerciais, usando SQL, Pandas e Power BI, apoiando o acompanhamento contínuo de performance.\nAutomatizei a extração e validação de documentos de importação com Python e OpenAI API, reduzindo etapas manuais e aumentando a confiabilidade da conferência documental.",
                    en: "Automated ocean freight quote scraping (Maersk, CMA, MSC, and ONE) using Python and Playwright, centralizing quote data for operational analysis and comparison.\nBuilt data pipelines and Power BI dashboards integrated with SharePoint and Salesforce using Python and SQL, improving visibility of commercial and operational indicators.\nModeled and analyzed logistics and financial data for operational and commercial KPIs using SQL, Pandas, and Power BI, supporting continuous performance tracking.\nAutomated import document extraction and validation with Python and the OpenAI API, reducing manual steps and improving document review reliability.",
                },
            },
        ],
        metrics: [],
        stack: ["Playwright", "Power BI", "Azure", "OpenAI API"],
    },
    {
        slug: "cp-legal-claims",
        name: "CP Legal Claims",
        website: "https://cplc.com.br",
        place: { pt: "Remoto", en: "Remote" },
        roles: [
            {
                title: { pt: "Engenheiro de Dados Júnior", en: "Junior Data Engineer" },
                start: "2024-12",
                end: "2025-12",
                summary: {
                    pt: "ETL do HubSpot, dbt com Data Vault, coleta do Diário Oficial em AWS Lambda e detecção automática de trânsito em julgado.",
                    en: "HubSpot ETL, dbt with Data Vault, Official Gazette collection on AWS Lambda, and automatic legal-status detection.",
                },
                highlights: {
                    pt: "Configurei ETL via API do HubSpot com Python e BigQuery, substituindo aproximadamente 16 horas semanais de trabalho manual.\nEstruturei pipelines ETL com dbt e Data Vault para padronizar dados do HubSpot, aumentando a consistência dos relatórios.\nAutomatizei a coleta do Diário Oficial com AWS Lambda, S3 e Python, garantindo extração contínua de dados jurídicos.\nModelei armazenamento e consulta de dados não estruturados com MongoDB, melhorando o registro e a rastreabilidade de processos.\nModelei e carreguei dados analíticos no BigQuery com SQL, otimizando a identificação de processos relevantes.\nDesenvolvi algoritmos em Python e SQL para detectar trânsito em julgado, prazos e valores, acelerando análises jurídicas em até 70%.",
                    en: "Configured ETL through the HubSpot API using Python and BigQuery, replacing approximately 16 hours of manual work per week.\nStructured ETL pipelines with dbt and Data Vault to standardize HubSpot data, improving report consistency.\nAutomated Brazilian Official Gazette (Diário Oficial) data collection with AWS Lambda, S3, and Python, ensuring continuous legal data extraction.\nModeled storage and querying of unstructured data with MongoDB, improving process tracking and traceability.\nModeled and loaded analytical data in BigQuery with SQL, improving identification of relevant legal cases.\nDeveloped algorithms in Python and SQL to detect final judgment status, deadlines, and values, accelerating legal analysis by up to 70%.",
                },
            },
            {
                title: { pt: "Analista de Dados Júnior", en: "Junior Data Analyst" },
                start: "2024-03",
                end: "2024-12",
                summary: {
                    pt: "Analytics em BigQuery e Hex, Power BI e alertas de divergência no HubSpot.",
                    en: "BigQuery and Hex analytics, Power BI, and HubSpot alerts.",
                },
                highlights: {
                    pt: "Resolvi inconsistências de dados financeiros usando SQL no BigQuery e Python no Hex.app, disponibilizando dados financeiros diários para investidores.\nCriei dashboards comerciais com filtros dinâmicos em Power BI e SQL, usados semanalmente pela equipe de vendas para decisões estratégicas.\nAutomatizei alertas por e-mail para divergências no HubSpot com Python e integração de dados, reduzindo cerca de 15 horas de retrabalho por semana.",
                    en: "Resolved financial data inconsistencies using SQL in BigQuery and Python in Hex.app, enabling daily financial data availability for investors.\nBuilt commercial dashboards with dynamic filters in Power BI and SQL, used weekly by the sales team for strategic decisions.\nAutomated email alerts for HubSpot data divergences using Python and data integration routines, reducing rework by around 15 hours per week.",
                },
            },
        ],
        metrics: [
            { value: "~16 h", label: { pt: "poupadas por semana, ETL do HubSpot", en: "saved per week, HubSpot ETL" } },
            { value: "70%", label: { pt: "análise jurídica mais rápida", en: "faster legal-status analysis" } },
        ],
        stack: ["BigQuery", "dbt", "AWS Lambda", "MongoDB"],
    },
    {
        slug: "lecex",
        name: "Lecex Brasil",
        website: "https://www.lecex.com",
        place: { pt: "Santos", en: "Santos" },
        roles: [
            {
                title: { pt: "Analista de Dados Júnior", en: "Junior Data Analyst" },
                start: "2023-06",
                end: "2024-03",
                summary: {
                    pt: "Scraping de fretes, migração de MySQL para PostgreSQL e publicação automatizada.",
                    en: "Freight scraping, a MySQL to PostgreSQL migration, and automated publishing.",
                },
                highlights: {
                    pt: "Implementei scraping completo e automático de dados de frete, usando Python e Web Scraping, poupando 20 horas de trabalho manual por semana.\nAutomatizei a migração de banco de dados, usando Python e SQL para migrar dados de MySQL para PostgreSQL, possibilitando levar novos dados ao novo sistema.\nAutomatizei publicações no site da empresa, usando Docker, PHP e Python, poupando 10 horas semanais.",
                    en: "Implemented complete and automated freight data scraping using Python and web scraping, saving 20 hours of manual work per week.\nAutomated database migration using Python and SQL to migrate data from MySQL to PostgreSQL, enabling new data ingestion into the new system.\nAutomated website publishing workflows using Docker, PHP, and Python, saving 10 hours per week.",
                },
            },
            {
                title: { pt: "Estagiário de Dados", en: "Data Analyst Intern" },
                start: "2023-01",
                end: "2023-06",
                summary: {
                    pt: "Relatórios pela API do Google Analytics e dashboards de marketing e frete em Power BI.",
                    en: "Google Analytics API reports and Power BI dashboards for marketing and freight.",
                },
                highlights: {
                    pt: "Automatizei relatórios de marketing via API do Google Analytics, usando Python.\nDesenvolvi dashboard de dados de marketing em Power BI, usando SQL para modelagem das consultas, facilitando a interpretação de campanhas.\nDesenvolvi dashboard de análise de dados de frete em Power BI, usando SQL e Python para consolidação da base, diminuindo o gasto com armadores em 22%.",
                    en: "Automated marketing reports through the Google Analytics API using Python.\nDeveloped a marketing data dashboard in Power BI, using SQL for query modeling, making campaign interpretation easier.\nDeveloped a freight data analysis dashboard in Power BI, using SQL and Python to consolidate the dataset, reducing shipping carrier costs by 22%.",
                },
            },
        ],
        metrics: [
            { value: "−22%", label: { pt: "gasto com armadores", en: "carrier costs" } },
            { value: "20 h", label: { pt: "poupadas por semana, scraping", en: "saved per week, scraping" } },
        ],
        stack: ["Python", "SQL", "Power BI", "PostgreSQL"],
    },
    {
        slug: "happy",
        name: "Happy",
        website: "https://happy.com.br",
        place: { pt: "Santos · presencial", en: "Santos · on-site" },
        roles: [
            {
                title: { pt: "Instrutor de Programação", en: "Programming Instructor" },
                start: "2022-08",
                end: "2023-01",
                summary: {
                    pt: "Pensamento computacional, algoritmos e aulas por projeto para quatro turmas.",
                    en: "Computational thinking, algorithms and project-based classes for four groups.",
                },
                highlights: {
                    pt: "Estruturei a trilha de Computational Thinking para 4 turmas, aumentando a taxa de conclusão dos módulos de 68% para 89% em 6 meses.\nReformulei as aulas de algoritmos com exercícios progressivos, reduzindo o tempo médio de resolução de desafios de 45 para 28 minutos.\nConduzi projetos práticos em equipe, aumentando a entrega de projetos completos de 61% para 87%.",
                    en: "Structured the Computational Thinking track for 4 classes, increasing module completion from 68% to 89% in 6 months.\nRedesigned algorithms classes with progressive exercises, reducing average challenge resolution time from 45 to 28 minutes.\nLed hands-on team projects, increasing complete project delivery from 61% to 87%.",
                },
            },
        ],
        metrics: [],
        stack: ["Teaching", "Algorithms"],
    },
];

function monthWeight(date: MonthDate | null): number {
    if (!date) return Number.POSITIVE_INFINITY;
    const [year, month = "1"] = date.split("-");
    return Number(year) * 12 + Number(month);
}

function companyEnd(company: ExperienceCompany): MonthDate | null {
    if (company.roles.some((role) => role.end === null)) return null;
    return company.roles.reduce<MonthDate | null>((latest, role) => {
        if (!latest || monthWeight(role.end) > monthWeight(latest)) return role.end;
        return latest;
    }, null);
}

function companyStart(company: ExperienceCompany): MonthDate {
    return company.roles.reduce(
        (earliest, role) => (monthWeight(role.start) < monthWeight(earliest) ? role.start : earliest),
        company.roles[0].start
    );
}

/** Most recent first; roles inside a company also most recent first. */
export const experiences: ExperienceCompany[] = experiencesSeed
    .map((company) => ({
        ...company,
        roles: [...company.roles].sort((a, b) => monthWeight(b.start) - monthWeight(a.start)),
    }))
    .sort((a, b) => monthWeight(companyEnd(b)) - monthWeight(companyEnd(a)));

export function getCompanyPeriod(company: ExperienceCompany) {
    return { start: companyStart(company), end: companyEnd(company) };
}

export function getCurrentCompany(lang: Lang) {
    const current = experiences.find((company) => companyEnd(company) === null);
    return current ? { name: current.name, role: current.roles[0].title[lang] } : undefined;
}
