import { Link, Navigate, useParams } from "react-router-dom";
import { ButtonLink } from "../components/ui/Buttons";
import { Figure, SectionLabel } from "../components/ui/Figure";
import { Badge } from "../components/ui/Status";
import { statusLed } from "../utils/status";
import { APP_ROUTES } from "../config/routes";
import { FLAGSHIP_RESEARCH_SLUG, getProject, projectHref } from "../content/projects";
import type { Architecture, Fact, Project } from "../content/types";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPeriod } from "../utils/format";

function useFacts(project: Project): Fact[] {
    const { lang } = useLang();
    if (project.facts) return project.facts;

    return [
        { label: { pt: "Organização", en: "Organization" }, value: project.org },
        ...(project.role ? [{ label: { pt: "Papel", en: "Role" }, value: project.role }] : []),
        ...(project.team ? [{ label: { pt: "Equipe", en: "Team" }, value: project.team }] : []),
        { label: { pt: "Período", en: "Period" }, value: formatPeriod(project.period, lang), mono: true },
        { label: "Stack", value: project.stack.join(" · ") },
    ];
}

function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
    const { l } = useLang();

    return (
        <div className="flex flex-col gap-5 rounded-[4px] border border-line bg-furniture p-6 md:flex-row md:items-stretch md:p-9">
            {architecture.columns.map((column, index) => (
                <div key={l(column.label)} className="contents">
                    {index > 0 && (
                        <div aria-hidden="true" className="flex flex-none items-center justify-center font-mono text-graphite md:w-6">
                            <span className="md:hidden">↓</span>
                            <span className="hidden md:inline">→</span>
                        </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                        <span className="pb-1 font-mono text-[11px] uppercase text-graphite">{l(column.label)}</span>
                        {column.nodes.map((node) => (
                            <div
                                key={l(node.label)}
                                className={`border px-3.5 py-3 text-sm ${
                                    node.highlight
                                        ? "border-signal shadow-[0_0_0_3px_rgb(255_0_0/0.12)]"
                                        : "border-paper/[0.18]"
                                }`}
                            >
                                {l(node.label)}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function ProjectPage() {
    const { slug } = useParams<{ slug: string }>();
    const project = getProject(slug);

    if (slug === FLAGSHIP_RESEARCH_SLUG) return <Navigate to={APP_ROUTES.research} replace />;
    if (!project) return <ProjectNotFound />;
    return <CaseStudy project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
    const { t, l } = useLang();
    const facts = useFacts(project);
    usePageMeta(l(project.title), l(project.summary));

    const visibility =
        project.visibility === "public" ? (
            <Badge variant="off">{t("status.public")}</Badge>
        ) : (
            <Badge variant="off">{t(`status.${project.visibility}`)}</Badge>
        );
    const body = [
        { id: "problem", text: project.problem },
        { id: "approach", text: project.approach },
        { id: "impact", text: project.impact },
    ].filter((section) => section.text);
    const related = (project.related ?? []).map(getProject).filter((item): item is Project => Boolean(item));

    return (
        <article className="mx-auto flex max-w-[1200px] flex-col gap-14 px-5 pb-28 pt-14 md:px-8 md:pt-20">
            <header className="flex flex-wrap items-end gap-12">
                <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
                    <Link to={APP_ROUTES.projects} className="eyebrow hover:text-paper">
                        {t("project.back")}
                    </Link>
                    <h1 className="m-0 font-display text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-balance md:text-[54px]">
                        {l(project.title)}
                    </h1>
                    <p className={`m-0 max-w-[660px] text-lg leading-[1.65] text-graphite ${project.intro ? "drop-cap" : ""}`}>
                        {l(project.intro ?? project.summary)}
                    </p>
                </div>
                <div className="flex flex-[1_1_280px] flex-col items-start gap-2.5">
                    <Badge variant={statusLed(project.status)}>{t(`status.${project.status}`)}</Badge>
                    {visibility}
                    {(project.links?.repo || project.links?.demo || project.links?.paper) && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {project.links?.demo && (
                                <ButtonLink to={project.links.demo} className="min-h-10 px-4 text-[13px]">
                                    {t("project.demo")} ↗
                                </ButtonLink>
                            )}
                            {project.links?.paper && (
                                <ButtonLink to={project.links.paper} variant="secondary" className="min-h-10 px-4 text-[13px]">
                                    PDF ↗
                                </ButtonLink>
                            )}
                            {project.links?.repo && (
                                <ButtonLink to={project.links.repo} variant="secondary" className="min-h-10 px-4 text-[13px]">
                                    {t("project.repo")} ↗
                                </ButtonLink>
                            )}
                        </div>
                    )}
                </div>
            </header>

            <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-px border border-line bg-line">
                {facts.map((fact) => (
                    <div key={l(fact.label)} className="flex flex-col gap-1.5 bg-ink px-5 py-[18px]">
                        <dt className="font-mono text-[11px] uppercase text-graphite">{l(fact.label)}</dt>
                        <dd className={`m-0 text-[15px] ${fact.mono ? "font-mono" : ""}`}>{l(fact.value)}</dd>
                    </div>
                ))}
            </dl>

            {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-6 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
                    {project.metrics.map((metric, index) => (
                        <div
                            key={l(metric.label)}
                            className={`flex flex-col gap-1.5 border-t pt-4 ${index === 0 ? "border-signal" : "border-paper/20"}`}
                        >
                            <span className={`font-mono text-[36px] md:text-[44px] ${metric.pending ? "text-graphite" : ""}`}>
                                {metric.value}
                            </span>
                            <span className="text-sm text-graphite">{l(metric.label)}</span>
                        </div>
                    ))}
                </div>
            )}

            {project.architecture && (
                <Figure number={1} caption={l(project.architecture.caption)}>
                    <ArchitectureDiagram architecture={project.architecture} />
                </Figure>
            )}

            {body.length > 0 && (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-10">
                    {body.map((section) => (
                        <section key={section.id} aria-labelledby={`h-${section.id}`} className="flex flex-col gap-3">
                            <SectionLabel id={`h-${section.id}`}>{t(`project.${section.id}`)}</SectionLabel>
                            <p className="m-0 text-base leading-[1.7] text-mist">{l(section.text!)}</p>
                        </section>
                    ))}
                </div>
            )}

            {related.length > 0 && (
                <nav aria-labelledby="h-related" className="flex flex-col border-t border-line-strong pt-7">
                    <SectionLabel id="h-related" className="pb-3">
                        {project.kind === "professional"
                            ? t("project.relatedAt", { org: l(project.org) })
                            : t("project.related")}
                    </SectionLabel>
                    {related.map((item) => (
                        <Link
                            key={item.slug}
                            to={projectHref(item)}
                            className="row-hover -mx-2 flex flex-wrap gap-x-6 gap-y-1 border-b border-line px-2 py-3.5 text-paper"
                        >
                            <span className="flex-1 text-[15px]">
                                {l(item.title)} <span className="text-graphite">· {l(item.summary)}</span>
                            </span>
                            <span className="font-mono text-xs text-graphite">{item.stack.slice(0, 3).join(" · ")}</span>
                        </Link>
                    ))}
                </nav>
            )}
        </article>
    );
}

function ProjectNotFound() {
    const { t } = useLang();
    usePageMeta(t("notFound.eyebrow"), t("project.notFoundBody"));

    return (
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 px-5 pb-32 pt-24 md:px-8">
            <span className="eyebrow">404</span>
            <h1 className="m-0 font-display text-[44px] font-normal leading-[1.05]">{t("project.notFoundTitle")}</h1>
            <p className="m-0 text-[17px] text-graphite">{t("project.notFoundBody")}</p>
            <ButtonLink to={APP_ROUTES.projects}>{t("nav.projects")} →</ButtonLink>
        </div>
    );
}

export default ProjectPage;
