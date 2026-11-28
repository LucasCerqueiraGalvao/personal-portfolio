import { APP_ROUTES } from "../../config/routes";
import type { Project, ProjectCategory } from "../types";
import { documentsReader } from "./documents-reader";
import { aesInC, b3StockPrediction, energyTransparency, mastersFwi } from "./earlier-research";
import { exploraPlus } from "./explora-plus";
import { freightQuoteScrapers } from "./freight-quote-scrapers";
import { linusAccountingClose } from "./linus-accounting-close";
import { linusDashboardsHub } from "./linus-dashboards-hub";
import { linusDataWarehouse } from "./linus-data-warehouse";
import { linusShippingEtl } from "./linus-shipping-etl";
import { omieLuftIntegration } from "./omie-luft-integration";
import { parallelStatistics } from "./parallel-statistics";
import { salesForecast } from "./sales-forecast";
import { codexDiscordGateway, meetingCopilot, personalPortfolio } from "./tooling";
import { transformerEfficiency } from "./transformer-efficiency";

/** The flagship research project has its own page at /research. */
export const FLAGSHIP_RESEARCH_SLUG = transformerEfficiency.slug;

/** Order here is the order of the index (newest and most important first). */
const allProjects: Project[] = [
    transformerEfficiency,
    linusDataWarehouse,
    linusDashboardsHub,
    omieLuftIntegration,
    linusShippingEtl,
    linusAccountingClose,
    salesForecast,
    exploraPlus,
    parallelStatistics,
    meetingCopilot,
    codexDiscordGateway,
    personalPortfolio,
    documentsReader,
    freightQuoteScrapers,
    b3StockPrediction,
    energyTransparency,
    aesInC,
    mastersFwi,
];

export const projects: Project[] = import.meta.env.DEV
    ? allProjects
    : allProjects.filter((project) => !project.draft);

export const PROJECT_CATEGORIES: ProjectCategory[] = [
    "research",
    "data",
    "automation",
    "analytics",
    "academic",
    "tooling",
];

export function projectHref(project: Project): string {
    return project.slug === FLAGSHIP_RESEARCH_SLUG ? APP_ROUTES.research : APP_ROUTES.project(project.slug);
}

export function getProject(slug: string | undefined): Project | undefined {
    return projects.find((project) => project.slug === slug);
}

/** Selected work on the home page: production systems and public tools, not research. */
export const selectedWork: Project[] = projects.filter(
    (project) => project.featured && project.kind !== "research"
);

export const earlierResearch: Project[] = projects.filter(
    (project) => project.kind === "research" && project.slug !== FLAGSHIP_RESEARCH_SLUG && !project.draft
);

/** Old slugs from the previous portfolio, kept so shared links still land somewhere useful. */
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
};
