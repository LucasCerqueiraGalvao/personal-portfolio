import { motion } from "framer-motion";
import { ProjectCard } from "../components/ProjectCard";
import { Led } from "../components/ui/Status";
import { SpeedQualityChart } from "../components/research/SpeedQualityChart";
import { ButtonLink, CopyButton } from "../components/ui/Buttons";
import { Figure } from "../components/ui/Figure";
import { CountUp } from "../components/ui/CountUp";
import { FLAGSHIP_RESEARCH_SLUG, getProject, projectHref, researchProjects } from "../content/projects";
import type { Publication } from "../content/types";
import { Link } from "react-router-dom";
import { profile } from "../content/profile";
import { events, publications, talks, technicalProduction } from "../content/publications";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPeriod } from "../utils/format";
import { riseIn, stagger } from "../utils/motion";

function RecordList({ title, rows }: { title: string; rows: { year: number; text: string; aside?: string }[] }) {
    return (
        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.05)} className="flex flex-col">
            <h3 className="eyebrow m-0 mb-3 font-normal">{title}</h3>
            {rows.map((row) => (
                <motion.div variants={riseIn} key={`${row.year}-${row.text}`} className="flex items-baseline gap-4 border-t border-line py-3">
                    <span className="w-10 flex-none font-mono text-xs text-graphite">{row.year}</span>
                    <span className="flex-1 text-sm text-paper">{row.text}</span>
                    {row.aside && <span className="text-right text-xs text-graphite">{row.aside}</span>}
                </motion.div>
            ))}
        </motion.section>
    );
}

/** Bibliographic entry, Lattes style: year, title, authors and venue, with links on the side. */
function PublicationRow({ publication }: { publication: Publication }) {
    const { t, l, lang } = useLang();
    const project = publication.project ? getProject(publication.project) : undefined;
    const citation = `${publication.citation} ${publication.title}. ${l(publication.venue)}`;

    return (
        <motion.li variants={riseIn} className="flex flex-wrap gap-x-6 gap-y-3 border-t border-line py-5">
            <span className="w-12 flex-none font-mono text-sm text-graphite">{publication.year}</span>
            <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-graphite">
                    {publication.type === "full-paper" ? t("publications.fullPaper") : t("publications.abstract")}
                </span>
                <span className="font-display text-lg leading-snug text-paper" lang="pt-BR">
                    {publication.title}
                </span>
                {publication.gloss && lang === "en" && <span className="text-sm italic text-mist">{l(publication.gloss)}</span>}
                <span className="text-xs leading-relaxed text-graphite">
                    {publication.citation} {l(publication.venue)}
                </span>
                {publication.award && (
                    <span className="inline-flex items-center gap-2 pt-1 font-mono text-[11px] uppercase text-paper">
                        <Led variant="on" />
                        {l(publication.award)}
                    </span>
                )}
            </div>
            <div className="flex items-start gap-2">
                {project && (
                    <Link
                        to={projectHref(project)}
                        className="inline-flex min-h-9 items-center rounded-full border border-line-strong px-3.5 font-mono text-xs text-paper transition-colors hover:border-paper/50"
                    >
                        {t("publications.caseStudy")} →
                    </Link>
                )}
                <CopyButton text={citation} label={t("publications.cite")} copiedLabel={t("publications.copied")} />
            </div>
        </motion.li>
    );
}

function ResearchPage() {
    const { t, l, lang } = useLang();
    const project = getProject(FLAGSHIP_RESEARCH_SLUG)!;
    const research = project.research!;
    usePageMeta(t("nav.research"), l(project.summary));

    const facts = [
        { label: t("research.lab"), value: "LPCIAD · UNISANTOS" },
        { label: t("research.advisor"), value: research.advisor ?? "" },
        { label: t("research.period"), value: formatPeriod(project.period, lang) },
    ];

    return (
        <motion.article
            className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 pb-24 pt-12 md:px-8 md:pt-16"
            initial="hidden"
            animate="show"
            variants={stagger(0.08)}
        >
            <motion.header variants={riseIn} className="flex flex-col gap-5">
                <span className="eyebrow">{t("research.eyebrow")}</span>
                <h1 className="m-0 max-w-4xl font-display text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-balance md:text-[52px]">
                    {l(project.title)}
                </h1>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                    {facts.map((fact) => (
                        <div key={fact.label} className="flex flex-col gap-0.5">
                            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-graphite">{fact.label}</span>
                            <span className="text-sm text-paper">{fact.value}</span>
                        </div>
                    ))}
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                    {project.links?.paper && (
                        <ButtonLink to={project.links.paper} className="min-h-10 px-4 text-[13px]">
                            {t("research.paper")} ↗
                        </ButtonLink>
                    )}
                    {project.links?.repo && (
                        <ButtonLink to={project.links.repo} variant="secondary" className="min-h-10 px-4 text-[13px]">
                            {t("research.code")} ↗
                        </ButtonLink>
                    )}
                    <CopyButton text={research.citation} label={t("research.cite")} copiedLabel={t("research.copied")} />
                </div>
            </motion.header>

            {research.award && (
                <motion.div variants={riseIn} className="flex items-center gap-3.5 rounded-[6px] border border-signal/30 bg-furniture px-5 py-4">
                    <span aria-hidden="true" className="size-2 flex-none animate-pulse rounded-full bg-signal shadow-[0_0_10px_rgb(255_0_0/0.8)]" />
                    <span className="text-sm">{l(research.award)}</span>
                </motion.div>
            )}

            <motion.div variants={riseIn} className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
                <div className="flex flex-col gap-6">
                    <p className="drop-cap m-0 font-display text-[19px] leading-[1.6] md:text-xl">{l(project.intro!)}</p>
                    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-line bg-line">
                        {project.metrics?.map((metric, index) => (
                            <div key={metric.value} className="flex flex-col gap-1 bg-furniture p-5">
                                <span className={`font-mono text-3xl md:text-4xl ${index === 1 ? "text-signal" : "text-paper"}`}><CountUp value={metric.value} /></span>
                                <span className="text-xs text-graphite">{l(metric.label)}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <Figure number={1} caption={t("research.fig3Caption")}>
                    <SpeedQualityChart />
                </Figure>
            </motion.div>

            <motion.div variants={riseIn} className="grid gap-4 md:grid-cols-3">
                {[
                    { label: t("research.question"), text: l(research.question) },
                    { label: t("research.finding"), text: l(research.finding) },
                    { label: t("research.meaning"), text: l(research.meaning) },
                ].map((block, index) => (
                    <section key={block.label} className="flex flex-col gap-2 rounded-[6px] border border-line bg-furniture p-5">
                        <h2 className="m-0 flex gap-2 font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-graphite">
                            <span className="text-signal">0{index + 1}</span>
                            {block.label}
                        </h2>
                        <p className="m-0 text-[15px] leading-relaxed text-mist">{block.text}</p>
                    </section>
                ))}
            </motion.div>

            <motion.details variants={riseIn} className="group rounded-[6px] border border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-mono text-xs uppercase tracking-[0.08em] text-graphite hover:text-paper [&::-webkit-details-marker]:hidden">
                    {t("research.setup")}
                    <span className="transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <dl className="m-0 grid border-t border-line px-5 py-2 sm:grid-cols-[160px_minmax(0,1fr)]">
                    {research.setup.map((fact) => (
                        <div key={l(fact.label)} className="contents">
                            <dt className="eyebrow pt-3 sm:py-3">{l(fact.label)}</dt>
                            <dd className="m-0 border-b border-line pb-3 pt-1 text-sm last:border-0 sm:py-3">{l(fact.value)}</dd>
                        </div>
                    ))}
                </dl>
                <div className="flex flex-col gap-2 border-t border-line px-5 py-4">
                    {research.notes.map((note, index) => (
                        <p key={index} className="m-0 text-[13px] leading-relaxed text-graphite">
                            <span className="mr-2 font-mono text-paper">{t("research.note", { n: index + 1 })}</span>
                            {l(note)}
                        </p>
                    ))}
                </div>
            </motion.details>

            <section aria-labelledby="h-projects" className="flex flex-col gap-6 border-t border-line pt-12">
                <div className="flex flex-col gap-2">
                    <span className="eyebrow">{t("research.projectsEyebrow", { count: researchProjects.length + 1 })}</span>
                    <h2 id="h-projects" className="m-0 font-display text-[32px] font-normal leading-none md:text-[40px]">
                        {t("research.projects")}
                    </h2>
                </div>
                <motion.div
                    className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={stagger(0.06)}
                >
                    {researchProjects.map((item) => (
                        <ProjectCard key={item.slug} project={item} compact />
                    ))}
                </motion.div>
            </section>

            <section id="publications" aria-labelledby="h-pubs" className="flex scroll-mt-28 flex-col gap-6 border-t border-line pt-12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <span className="eyebrow">{t("research.recordEyebrow")}</span>
                        <h2 id="h-pubs" className="m-0 font-display text-[32px] font-normal leading-none md:text-[40px]">
                            {t("research.publications")}
                        </h2>
                    </div>
                    <a href={profile.social.lattes} target="_blank" rel="noreferrer" className="link font-mono text-xs text-mist">
                        {profile.citationName} · Lattes ↗
                    </a>
                </div>
                <motion.ol
                    className="m-0 flex list-none flex-col p-0"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={stagger(0.06)}
                >
                    {[...publications]
                        .sort((a, b) => b.year - a.year)
                        .map((publication) => (
                            <PublicationRow key={publication.id} publication={publication} />
                        ))}
                </motion.ol>

                <div className="grid gap-10 pt-4 md:grid-cols-2">
                    <RecordList
                        title={t("research.talks")}
                        rows={talks.map((talk) => ({ year: talk.year, text: l(talk.title), aside: talk.venue }))}
                    />
                    <div className="flex flex-col gap-10">
                        <RecordList
                            title={t("research.technical")}
                            rows={technicalProduction.map((item) => ({ year: item.year, text: item.title, aside: l(item.kind) }))}
                        />
                        <details className="group">
                            <summary className="eyebrow flex cursor-pointer list-none items-center justify-between border-b border-line pb-3 hover:text-paper [&::-webkit-details-marker]:hidden">
                                {t("research.events", { count: events.length })}
                                <span className="transition-transform duration-200 group-open:rotate-45">+</span>
                            </summary>
                            {events.map((event) => (
                                <div key={`${event.year}-${event.name}`} className="flex items-baseline gap-4 border-b border-line py-2.5">
                                    <span className="w-10 flex-none font-mono text-xs text-graphite">{event.year}</span>
                                    <span className="text-sm text-mist">{event.name}</span>
                                </div>
                            ))}
                        </details>
                    </div>
                </div>
            </section>
        </motion.article>
    );
}

export default ResearchPage;
