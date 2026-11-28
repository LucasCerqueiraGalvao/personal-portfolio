import { motion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ProjectCard } from "../components/ProjectCard";
import { ButtonLink } from "../components/ui/Buttons";
import { Badge } from "../components/ui/Status";
import { ProjectVisual } from "../components/visuals/ProjectVisual";
import { CountUp } from "../components/ui/CountUp";
import { APP_ROUTES } from "../config/routes";
import { experiences } from "../content/experiences";
import { FLAGSHIP_RESEARCH_SLUG, getProject, TECH_FILTERS } from "../content/projects";
import type { Project } from "../content/types";
import { useFlight } from "../hooks/useFlight";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPeriod } from "../utils/format";
import { riseIn, stagger } from "../utils/motion";
import { statusLed } from "../utils/status";
import { landFlight } from "../utils/visualFlight";

function ProjectPage() {
    const { slug } = useParams<{ slug: string }>();
    const project = getProject(slug);

    if (slug === FLAGSHIP_RESEARCH_SLUG) return <Navigate to={APP_ROUTES.research} replace />;
    if (!project) return <ProjectNotFound />;
    return <CaseStudy project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
    const { t, l, lang } = useLang();
    usePageMeta(l(project.title), l(project.summary));

    // The illustration may be flying in from the card that was clicked; the hero stays hidden until it lands.
    const heroRef = useRef<HTMLDivElement>(null);
    const incoming = useFlight()?.slug === project.slug;
    useLayoutEffect(() => {
        if (heroRef.current) landFlight(project.slug, heroRef.current);
    }, [project.slug]);

    const company = experiences.find((item) => item.slug === project.company);
    const blocks = [
        { id: "problem", text: project.problem },
        { id: "approach", text: project.approach },
        { id: "impact", text: project.impact },
    ].filter((block) => block.text);
    const related = (project.related ?? []).map(getProject).filter((item): item is Project => Boolean(item));
    const links = [
        project.links?.demo && { href: project.links.demo, label: t("project.demo") },
        project.links?.paper && { href: project.links.paper, label: "PDF" },
        project.links?.repo && { href: project.links.repo, label: t("project.repo") },
    ].filter((link): link is { href: string; label: string } => Boolean(link));

    return (
        <motion.article
            className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 pb-24 pt-10 md:px-8 md:pt-14"
            initial="hidden"
            animate="show"
            variants={stagger(0.08)}
        >
            <motion.div variants={riseIn} className="flex flex-col gap-4">
                <Link to={company ? APP_ROUTES.company(company.slug) : APP_ROUTES.projects} className="eyebrow self-start hover:text-paper">
                    ← {company ? company.name : t("nav.projects")}
                </Link>
                <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                    <div className="flex flex-col gap-5">
                        <h1 className="m-0 font-display text-[40px] font-normal leading-[1.05] tracking-[-0.02em] text-balance md:text-[52px]">
                            {l(project.title)}
                        </h1>
                        <p className="m-0 text-lg leading-relaxed text-graphite">{l(project.summary)}</p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant={statusLed(project.status)}>{t(`status.${project.status}`)}</Badge>
                            {project.visibility !== "public" && <Badge variant="off">{t(`status.${project.visibility}`)}</Badge>}
                        </div>
                        <dl className="m-0 flex flex-wrap gap-x-8 gap-y-3 pt-1">
                            {[
                                { label: t("project.organization"), value: l(project.org) },
                                project.role && { label: t("project.role"), value: l(project.role) },
                                project.team && { label: t("project.team"), value: l(project.team) },
                                { label: t("project.period"), value: formatPeriod(project.period, lang) },
                            ]
                                .filter((item): item is { label: string; value: string } => Boolean(item))
                                .map((item) => (
                                    <div key={item.label} className="flex flex-col gap-1">
                                        <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-graphite">{item.label}</dt>
                                        <dd className="m-0 text-sm text-paper">{item.value}</dd>
                                    </div>
                                ))}
                        </dl>
                    </div>
                    <div
                        ref={heroRef}
                        className="overflow-hidden rounded-[8px] border border-line shadow-[0_30px_80px_-40px_rgb(255_0_0/var(--glow-shadow))]"
                        style={incoming ? { opacity: 0 } : undefined}
                    >
                        <ProjectVisual visual={project.visual} />
                    </div>
                </div>
            </motion.div>

            {project.metrics && project.metrics.length > 0 && (
                <motion.div variants={riseIn} className="grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-4">
                    {project.metrics.map((metric, index) => (
                        <div key={l(metric.label)} className="flex flex-col gap-1 bg-ink p-5">
                            <span className={`font-mono text-3xl md:text-4xl ${index === 0 ? "text-signal" : "text-paper"}`}><CountUp value={metric.value} /></span>
                            <span className="text-xs text-graphite">{l(metric.label)}</span>
                        </div>
                    ))}
                </motion.div>
            )}

            {blocks.length > 0 && (
                <motion.div variants={riseIn} className="grid gap-4 md:grid-cols-3">
                    {blocks.map((block, index) => (
                        <section key={block.id} className="flex flex-col gap-2 rounded-[6px] border border-line bg-furniture p-5">
                            <h2 className="m-0 flex items-center gap-2 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-graphite">
                                <span className="text-signal">0{index + 1}</span>
                                {t(`project.${block.id}`)}
                            </h2>
                            <p className="m-0 text-[15px] leading-relaxed text-mist">{l(block.text!)}</p>
                        </section>
                    ))}
                </motion.div>
            )}

            <motion.div variants={riseIn} className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
                <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => {
                        const filter = TECH_FILTERS.find((item) => (item.match as readonly string[]).includes(tech));
                        const chip = "rounded-full border border-line-strong px-3 py-1 font-mono text-xs text-mist";
                        return filter ? (
                            <Link
                                key={tech}
                                to={`${APP_ROUTES.projects}?tech=${filter.id}`}
                                className={`${chip} transition-colors hover:border-paper/50 hover:text-paper`}
                            >
                                {tech}
                            </Link>
                        ) : (
                            <span key={tech} className={chip}>
                                {tech}
                            </span>
                        );
                    })}
                </div>
                {links.length > 0 && (
                    <div className="flex gap-2">
                        {links.map((link) => (
                            <ButtonLink key={link.href} to={link.href} variant="secondary" className="min-h-10 px-4 text-[13px]">
                                {link.label} ↗
                            </ButtonLink>
                        ))}
                    </div>
                )}
            </motion.div>

            {related.length > 0 && (
                <motion.section variants={riseIn} className="flex flex-col gap-5">
                    <h2 className="eyebrow m-0 font-normal">{t("project.related")}</h2>
                    <motion.div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={stagger(0.06)}>
                        {related.slice(0, 3).map((item) => (
                            <ProjectCard key={item.slug} project={item} compact />
                        ))}
                    </motion.div>
                </motion.section>
            )}
        </motion.article>
    );
}

function ProjectNotFound() {
    const { t } = useLang();
    usePageMeta("404", t("project.notFoundBody"));

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-5 pb-32 pt-24 md:px-8">
            <span className="eyebrow">404</span>
            <h1 className="m-0 font-display text-[44px] font-normal leading-[1.05]">{t("project.notFoundTitle")}</h1>
            <p className="m-0 text-[17px] text-graphite">{t("project.notFoundBody")}</p>
            <ButtonLink to={APP_ROUTES.projects}>{t("nav.projects")} →</ButtonLink>
        </div>
    );
}

export default ProjectPage;
