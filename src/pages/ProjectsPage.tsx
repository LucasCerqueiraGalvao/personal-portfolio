import { Link, useSearchParams } from "react-router-dom";
import { Led, StatusLabel } from "../components/ui/Status";
import { PROJECT_CATEGORIES, projectHref, projects } from "../content/projects";
import type { ProjectCategory } from "../content/types";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { periodYear } from "../utils/format";

const COLUMNS = "md:grid md:grid-cols-[56px_minmax(0,2.4fr)_minmax(0,1.1fr)_minmax(0,1.6fr)_150px] md:gap-5";

function ProjectsPage() {
    const { t, l } = useLang();
    const [params, setParams] = useSearchParams();
    usePageMeta(t("projects.title"), t("projects.lede"));

    const requested = params.get("c");
    const filter: ProjectCategory | "all" = PROJECT_CATEGORIES.includes(requested as ProjectCategory)
        ? (requested as ProjectCategory)
        : "all";
    const rows = projects.filter((project) => filter === "all" || project.category === filter);

    function pick(category: ProjectCategory | "all") {
        setParams(category === "all" ? {} : { c: category }, { replace: true, preventScrollReset: true });
    }

    return (
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 pb-28 pt-16 md:px-8 md:pt-[88px]">
            <header className="flex flex-wrap items-end justify-between gap-8">
                <div className="flex max-w-[680px] flex-col gap-4">
                    <span className="eyebrow">{t("projects.eyebrow")}</span>
                    <h1 className="m-0 font-display text-[44px] font-normal leading-[1.05] tracking-[-0.02em] md:text-[56px]">
                        {t("projects.title")}
                    </h1>
                    <p className="m-0 text-[17px] leading-[1.65] text-graphite">{t("projects.lede")}</p>
                </div>
                <span className="font-mono text-[13px] text-graphite" aria-live="polite">
                    {t("projects.count", { shown: rows.length, total: projects.length })}
                </span>
            </header>

            <div role="group" aria-label={t("projects.filter")} className="flex flex-wrap gap-2">
                {(["all", ...PROJECT_CATEGORIES] as const).map((category) => {
                    const selected = category === filter;
                    return (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => pick(category)}
                            className={`min-h-10 rounded-full border px-3.5 text-[13px] transition-colors duration-200 ${
                                selected
                                    ? "border-signal bg-furniture text-paper"
                                    : "border-line-strong text-graphite hover:border-line-bold hover:text-paper"
                            }`}
                        >
                            {t(`category.${category}`)}
                        </button>
                    );
                })}
            </div>

            <div className="border-t border-line-strong">
                <div className={`hidden border-b border-line px-2 py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-graphite ${COLUMNS}`}>
                    <span>{t("projects.year")}</span>
                    <span>{t("projects.project")}</span>
                    <span>{t("projects.context")}</span>
                    <span>{t("projects.stack")}</span>
                    <span>{t("projects.status")}</span>
                </div>
                <ul className="m-0 list-none p-0">
                    {rows.map((project) => (
                        <li key={project.slug}>
                            <Link
                                to={projectHref(project)}
                                className={`row-hover flex flex-col gap-2 border-b border-line px-2 py-5 text-paper md:items-baseline md:py-[18px] ${COLUMNS}`}
                            >
                                <span className="font-mono text-[13px] text-graphite">
                                    {periodYear(project.period)}
                                    <span className="text-graphite md:hidden"> · {l(project.org)}</span>
                                </span>
                                <span className="flex flex-col gap-1">
                                    <span className="font-display text-xl leading-[1.25]">{l(project.title)}</span>
                                    <span className="text-[13px] text-graphite">
                                        {l(project.type)}
                                        {project.draft && " · draft"}
                                    </span>
                                </span>
                                <span className="hidden text-sm text-mist md:inline">{l(project.org)}</span>
                                <span className="font-mono text-xs leading-[1.6] text-graphite">{project.stack.join(" · ")}</span>
                                <StatusLabel status={project.status} visibility={project.visibility} />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-graphite">
                <Led variant="on" /> {t("status.production")} <span aria-hidden="true">·</span>
                <Led variant="ring" /> {t("status.research")} <span aria-hidden="true">·</span>
                <Led variant="off" /> {l({ pt: "concluído, protótipo ou proposta", en: "finished, prototype or proposal" })}
            </p>
        </div>
    );
}

export default ProjectsPage;
