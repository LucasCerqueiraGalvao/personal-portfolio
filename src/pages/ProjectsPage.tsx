import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { ProjectCard } from "../components/ProjectCard";
import { matchesTech, projects, TECH_FILTERS, type TechFilterId } from "../content/projects";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";

function ProjectsPage() {
    const { t } = useLang();
    const [params, setParams] = useSearchParams();
    usePageMeta(t("projects.title"), t("projects.lede"));

    const requested = params.get("tech");
    const filter = TECH_FILTERS.some((item) => item.id === requested) ? (requested as TechFilterId) : null;
    const rows = filter ? projects.filter((project) => matchesTech(project, filter)) : projects;

    function pick(id: TechFilterId | null) {
        setParams(id ? { tech: id } : {}, { replace: true, preventScrollReset: true });
    }

    const chips: { id: TechFilterId | null; label: string }[] = [
        { id: null, label: t("projects.all") },
        ...TECH_FILTERS.map((item) => ({ id: item.id, label: item.label })),
    ];

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pb-24 pt-12 md:px-8 md:pt-16">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-3">
                    <span className="eyebrow">{t("projects.eyebrow")}</span>
                    <h1 className="m-0 font-display text-[44px] font-normal leading-none tracking-[-0.02em] md:text-[56px]">
                        {t("projects.title")}
                    </h1>
                </div>
                <span className="font-mono text-xs text-graphite" aria-live="polite">
                    {t("projects.count", { shown: rows.length, total: projects.length })}
                </span>
            </header>

            <div
                role="group"
                aria-label={t("projects.filter")}
                className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
            >
                {chips.map((chip) => {
                    const selected = chip.id === filter;
                    return (
                        <button
                            key={chip.id ?? "all"}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => pick(chip.id)}
                            className={`relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 ${
                                selected ? "text-ink" : "text-mist hover:text-paper"
                            }`}
                        >
                            {selected && (
                                <motion.span
                                    layoutId="tech-chip"
                                    className="absolute inset-0 rounded-full bg-paper"
                                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                />
                            )}
                            {!selected && <span className="absolute inset-0 rounded-full border border-line-strong" />}
                            <span className="relative">{chip.label}</span>
                        </button>
                    );
                })}
            </div>

            <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                    {rows.map((project, index) => (
                        <ProjectCard key={project.slug} project={project} index={index} />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}

export default ProjectsPage;
