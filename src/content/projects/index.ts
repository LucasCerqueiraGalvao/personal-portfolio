import { APP_ROUTES } from "../../config/routes";
import type { Project } from "../types";
import { documentsReader } from "./documents-reader";
import { crmDbtDataVault, lecexFreightAnalytics, legalDataPlatform } from "./earlier-jobs";
import { aesInC, b3StockPrediction, energyTransparency, mastersViscoacoustic } from "./earlier-research";
import { exploraPlus } from "./explora-plus";
import { freightQuoteScrapers } from "./freight-quote-scrapers";
import { linusAccountingClose } from "./linus-accounting-close";
import { linusDashboardsHub } from "./linus-dashboards-hub";
import { linusDataWarehouse } from "./linus-data-warehouse";
import { linusShippingEtl } from "./linus-shipping-etl";
import { omieLuftIntegration } from "./omie-luft-integration";
import { parallelStatistics } from "./parallel-statistics";
import { romanNumerals } from "./roman-numerals";
import { salesForecast } from "./sales-forecast";
import { codexDiscordGateway, meetingCopilot, personalPortfolio } from "./tooling";
import { transformerEfficiency } from "./transformer-efficiency";

/** The flagship research project has its own page at /research. */
export const FLAGSHIP_RESEARCH_SLUG = transformerEfficiency.slug;

/** Order here is the order of the index (most important first). */
const allProjects: Project[] = [
    transformerEfficiency,
    linusDataWarehouse,
    omieLuftIntegration,
    linusDashboardsHub,
    salesForecast,
    linusShippingEtl,
    linusAccountingClose,
    documentsReader,
    freightQuoteScrapers,
    legalDataPlatform,
    crmDbtDataVault,
    exploraPlus,
    lecexFreightAnalytics,
    b3StockPrediction,
    romanNumerals,
    codexDiscordGateway,
    meetingCopilot,
    parallelStatistics,
    energyTransparency,
    aesInC,
    personalPortfolio,
    mastersViscoacoustic,
];

export const projects: Project[] = import.meta.env.DEV
    ? allProjects
    : allProjects.filter((project) => !project.draft);

/** One row of chips on /projects. Each filter matches any of its stack names. */
export const TECH_FILTERS = [
    { id: "python", label: "Python", match: ["Python", "Django", "Flask", "Streamlit", "Pandas", "LightGBM", "XGBoost"] },
    { id: "sql", label: "SQL", match: ["SQL", "dbt", "PostgreSQL", "BigQuery", "PostGIS"] },
    { id: "bigquery", label: "BigQuery", match: ["BigQuery"] },
    { id: "gcp", label: "GCP", match: ["GCP", "Cloud Run", "Pub/Sub", "Cloud Tasks", "Firestore"] },
    { id: "aws", label: "AWS", match: ["AWS"] },
    { id: "ml", label: "ML", match: ["PyTorch", "CUDA", "TorchAO", "LightGBM", "Chronos", "XGBoost", "LSTM"] },
    { id: "llm", label: "LLM", match: ["LLM", "OpenAI API", "faster-whisper", "speech-to-text"] },
    { id: "scraping", label: "Scraping", match: ["Playwright"] },
    { id: "bi", label: "Power BI", match: ["Power BI", "Streamlit"] },
    { id: "parallel", label: "C · CUDA", match: ["C", "C++", "CUDA", "OpenMP"] },
    { id: "react", label: "React", match: ["React", "React Native", "TypeScript"] },
] as const;

export type TechFilterId = (typeof TECH_FILTERS)[number]["id"];

export function matchesTech(project: Project, id: TechFilterId): boolean {
    const filter = TECH_FILTERS.find((item) => item.id === id);
    return Boolean(filter?.match.some((name) => project.stack.includes(name)));
}

export function projectHref(project: Project): string {
    return project.slug === FLAGSHIP_RESEARCH_SLUG ? APP_ROUTES.research : APP_ROUTES.project(project.slug);
}

export function getProject(slug: string | undefined): Project | undefined {
    return projects.find((project) => project.slug === slug);
}

export function projectsForCompany(companySlug: string): Project[] {
    return projects.filter((project) => project.company === companySlug);
}

/** Old slugs from the previous portfolio, kept so shared links still land somewhere useful. */
/** Every research project except the flagship, newest first: the Lattes "Projetos de pesquisa" list. */
export const researchProjects: Project[] = projects
    .filter((project) => project.kind === "research" && project.slug !== FLAGSHIP_RESEARCH_SLUG)
    .sort((a, b) => researchOrder(b) - researchOrder(a));

/** Ongoing work first, then by the year it ends (or happened). */
function researchOrder(project: Project): number {
    if (project.period.end === null) return 9999;
    return Number((project.period.end ?? project.period.start).slice(0, 4));
}

export const LEGACY_PROJECT_SLUGS: Record<string, string> = {
    documents_reader: documentsReader.slug,
    cotation_scraper: freightQuoteScrapers.slug,
    ic_machine_learning: b3StockPrediction.slug,
    pcg_analise_de_dados: energyTransparency.slug,
    aes_code_in_c: aesInC.slug,
    codex_discord_gateway: codexDiscordGateway.slug,
    lucas_personal_portfolio: personalPortfolio.slug,
    fiscal_data_platform_emissions_product_analytics: linusDataWarehouse.slug,
    event_driven_integration_api_on_gcp: omieLuftIntegration.slug,
    legal_data_intelligence_platform: legalDataPlatform.slug,
    crm_analytics_platform_dbt_data_vault: crmDbtDataVault.slug,
};
