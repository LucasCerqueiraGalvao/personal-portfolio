import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ProjectCard } from "../components/ProjectCard";
import { ButtonLink } from "../components/ui/Buttons";
import { CountUp } from "../components/ui/CountUp";
import { APP_ROUTES } from "../config/routes";
import { experiences, getCompanyPeriod } from "../content/experiences";
import { projectsForCompany } from "../content/projects";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPeriod } from "../utils/format";
import { riseIn, stagger } from "../utils/motion";
import NotFoundPage from "./NotFoundPage";

function CompanyPage() {
    const { slug } = useParams<{ slug: string }>();
    const company = experiences.find((item) => item.slug === slug);
    if (!company) return <NotFoundPage />;
    return <CompanyView slug={company.slug} />;
}

function CompanyView({ slug }: { slug: string }) {
    const { t, l, lang } = useLang();
    const company = experiences.find((item) => item.slug === slug)!;
    const period = getCompanyPeriod(company);
    const companyProjects = projectsForCompany(company.slug);
    usePageMeta(company.name, l(company.roles[0].summary));

    return (
        <motion.div
            className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 pb-24 pt-10 md:px-8 md:pt-14"
            initial="hidden"
            animate="show"
            variants={stagger(0.08)}
        >
            <motion.header variants={riseIn} className="flex flex-col gap-5">
                <Link to={APP_ROUTES.experience} className="eyebrow self-start hover:text-paper">
                    ← {t("nav.experience")}
                </Link>
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="flex flex-col gap-3">
                        <span className="eyebrow flex items-center gap-2.5">
                            {period.end === null && <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_rgb(255_0_0/0.8)]" />}
                            {formatPeriod(period, lang)} · {l(company.place)}
                        </span>
                        <h1 className="m-0 font-display text-[52px] font-normal leading-none tracking-[-0.02em] md:text-[72px]">{company.name}</h1>
                    </div>
                    <ButtonLink to={company.website} variant="secondary" className="min-h-10 px-4 text-[13px]">
                        {company.website.replace(/^https?:\/\/(www\.)?/, "")} ↗
                    </ButtonLink>
                </div>
            </motion.header>

            <motion.div variants={riseIn} className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <ol className="m-0 flex list-none flex-col gap-0 p-0">
                    {company.roles.map((role, index) => (
                        <li key={role.start} className="relative flex gap-4 pb-6">
                            <div aria-hidden="true" className="flex flex-col items-center">
                                <span className="tl-dot" data-lit="true" data-current={role.end === null} />
                                {index < company.roles.length - 1 && <span className="mt-1.5 w-px flex-1 bg-paper/[0.16]" />}
                            </div>
                            <div className="flex min-w-0 flex-col gap-1.5">
                                <span className="text-lg text-paper">{l(role.title)}</span>
                                <span className="font-mono text-xs text-graphite">{formatPeriod({ start: role.start, end: role.end }, lang)}</span>
                                <p className="m-0 text-[15px] leading-relaxed text-graphite">{l(role.summary)}</p>
                                <details className="group">
                                    <summary className="cursor-pointer list-none font-mono text-xs text-graphite hover:text-paper [&::-webkit-details-marker]:hidden">
                                        <span className="inline-block transition-transform duration-200 group-open:rotate-90">›</span> {t("experience.details")}
                                    </summary>
                                    <ul className="m-0 mt-2.5 flex list-none flex-col gap-2 border-l border-line-strong p-0 pl-4">
                                        {l(role.highlights)
                                            .split("\n")
                                            .map((line) => (
                                                <li key={line} className="text-sm leading-relaxed text-mist">
                                                    {line}
                                                </li>
                                            ))}
                                    </ul>
                                </details>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="flex flex-col gap-4 self-start rounded-[6px] border border-line bg-furniture p-5">
                    {company.metrics.length > 0 && (
                        <div className="grid grid-cols-2 gap-4">
                            {company.metrics.map((metric, index) => (
                                <div key={metric.value} className="flex flex-col gap-1">
                                    <span className={`font-mono text-3xl ${index === 0 ? "text-signal" : "text-paper"}`}><CountUp value={metric.value} /></span>
                                    <span className="text-xs text-graphite">{l(metric.label)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                        {company.stack.map((tech) => (
                            <span key={tech} className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[11px] text-mist">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.div>

            {companyProjects.length > 0 && (
                <section className="flex flex-col gap-5">
                    <h2 className="eyebrow m-0 font-normal">
                        {t("company.projects", { count: companyProjects.length })}
                    </h2>
                    <motion.div
                        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-40px" }}
                        variants={stagger(0.06)}
                    >
                        {companyProjects.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </motion.div>
                </section>
            )}
        </motion.div>
    );
}

export default CompanyPage;
