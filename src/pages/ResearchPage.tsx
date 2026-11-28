import { Link } from "react-router-dom";
import { SpeedQualityChart } from "../components/research/SpeedQualityChart";
import { ButtonLink, CopyButton } from "../components/ui/Buttons";
import { Figure, SectionLabel } from "../components/ui/Figure";
import { APP_ROUTES } from "../config/routes";
import { earlierResearch, FLAGSHIP_RESEARCH_SLUG, getProject } from "../content/projects";
import { KEY_VARIANT_ID, optVariants } from "../content/research-data";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatPeriod } from "../utils/format";

function NumberedHeading({ id, n, children }: { id: string; n: number; children: React.ReactNode }) {
    return (
        <h2 id={id} className="m-0 font-display text-[26px] font-normal md:text-[30px]">
            <span className="mr-3.5 font-mono text-sm text-signal">{n}</span>
            {children}
        </h2>
    );
}

function ResearchPage() {
    const { t, l, lang } = useLang();
    const project = getProject(FLAGSHIP_RESEARCH_SLUG)!;
    const research = project.research!;
    const key = optVariants.find((variant) => variant.id === KEY_VARIANT_ID)!;
    usePageMeta(t("nav.research"), l(project.summary));

    return (
        <article className="mx-auto flex max-w-[1040px] flex-col gap-14 px-5 pb-28 pt-16 md:px-8 md:pt-[88px]">
            <header className="flex max-w-[780px] flex-col gap-[22px]">
                <span className="eyebrow">{t("research.eyebrow")}</span>
                <h1 className="m-0 font-display text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-balance md:text-[52px]">
                    {l(project.title)}
                </h1>
                <div className="text-[15px] leading-[1.6] text-graphite">
                    <span className="text-paper">{research.authors.split(",")[0]}</span>,
                    {research.authors.split(",").slice(1).join(",")} ({l({ pt: "orientador", en: "advisor" })}) ·{" "}
                    {l(research.affiliation)}
                </div>
                <div className="flex flex-wrap gap-2.5">
                    {project.links?.paper && (
                        <ButtonLink to={project.links.paper} className="min-h-10 px-4 text-[13px]">
                            {t("research.paper")}
                        </ButtonLink>
                    )}
                    {project.links?.slides && (
                        <ButtonLink to={project.links.slides} variant="secondary" className="min-h-10 px-4 text-[13px]">
                            Slides
                        </ButtonLink>
                    )}
                    {project.links?.repo && (
                        <ButtonLink to={project.links.repo} variant="secondary" className="min-h-10 px-4 text-[13px]">
                            {t("research.code")}
                        </ButtonLink>
                    )}
                    <CopyButton text={research.citation} label={t("research.cite")} copiedLabel={t("research.copied")} />
                </div>
            </header>

            {research.award && (
                <div className="flex items-center gap-3.5 rounded-[3px] border border-signal/25 bg-furniture px-5 py-4">
                    <span aria-hidden="true" className="size-2 flex-none rounded-full bg-signal shadow-[0_0_10px_rgb(255_0_0/0.8)]" />
                    <span className="text-sm leading-normal">{l(research.award)}</span>
                </div>
            )}

            <section aria-labelledby="h-abs" className="flex max-w-[680px] flex-col gap-3.5">
                <SectionLabel id="h-abs">{t("research.abstract")}</SectionLabel>
                <p className="drop-cap m-0 font-display text-[19px] leading-[1.6] md:text-[21px]">{l(project.intro!)}</p>
            </section>

            <div className="flex flex-wrap gap-14">
                <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-12">
                    <section aria-labelledby="h-q" className="flex flex-col gap-4">
                        <NumberedHeading id="h-q" n={1}>
                            {t("research.question")}
                        </NumberedHeading>
                        <p className="m-0 text-[17px] leading-[1.75] text-mist">{l(research.question)}</p>
                    </section>

                    <section aria-labelledby="h-s" className="flex flex-col gap-4">
                        <NumberedHeading id="h-s" n={2}>
                            {t("research.setup")}
                        </NumberedHeading>
                        <dl className="m-0 grid grid-cols-1 border-t border-line-strong sm:grid-cols-[160px_minmax(0,1fr)]">
                            {research.setup.map((fact) => (
                                <div key={l(fact.label)} className="contents">
                                    <dt className="eyebrow pt-3 sm:border-b sm:border-line sm:py-3">{l(fact.label)}</dt>
                                    <dd className="m-0 border-b border-line pb-3 pt-1 text-[15px] sm:py-3">{l(fact.value)}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section aria-labelledby="h-r" className="flex flex-col gap-5">
                        <NumberedHeading id="h-r" n={3}>
                            {t("research.finding")}
                        </NumberedHeading>
                        <p className="m-0 text-[17px] leading-[1.75] text-mist">{l(research.finding)}</p>
                        <Figure number={2} caption={t("research.fig2Caption")}>
                            <div className="grid grid-cols-2 gap-px border border-line bg-line">
                                <div className="flex flex-col gap-1.5 bg-furniture p-5 md:p-7">
                                    <span className="font-mono text-[32px] md:text-[44px]">{key.speedup.toFixed(3)}×</span>
                                    <span className="text-[13px] text-graphite">{t("research.speedupLabel")}</span>
                                </div>
                                <div className="flex flex-col gap-1.5 bg-furniture p-5 md:p-7">
                                    <span className="font-mono text-[32px] text-signal md:text-[44px]">+{Math.round(key.perplexity)}%</span>
                                    <span className="text-[13px] text-graphite">{t("research.pplLabel")}</span>
                                </div>
                            </div>
                        </Figure>
                        <Figure number={3} caption={t("research.fig3Caption")}>
                            <SpeedQualityChart />
                        </Figure>
                    </section>

                    <section aria-labelledby="h-c" className="flex flex-col gap-4">
                        <NumberedHeading id="h-c" n={4}>
                            {t("research.meaning")}
                        </NumberedHeading>
                        <p className="m-0 text-[17px] leading-[1.75] text-mist">{l(research.meaning)}</p>
                    </section>

                    <section aria-labelledby="h-cite" className="flex flex-col gap-3 border-t border-line-strong pt-7">
                        <SectionLabel id="h-cite">{t("research.cite")}</SectionLabel>
                        <p className="m-0 font-mono text-[13px] leading-[1.7] text-mist">{research.citation}</p>
                    </section>
                </div>

                <aside aria-label={t("research.notes")} className="flex min-w-0 flex-[1_1_220px] flex-col gap-7 md:pt-[60px]">
                    {research.notes.map((note, index) => (
                        <div
                            key={index}
                            className={`border-l pl-3.5 text-[13px] leading-[1.6] text-graphite ${index === 0 ? "border-signal" : "border-paper/20"}`}
                        >
                            <span className="font-mono text-paper">{t("research.note", { n: index + 1 })}</span>
                            <br />
                            {l(note)}
                        </div>
                    ))}
                    <dl className="m-0 flex flex-col gap-2 border-t border-line pt-[18px]">
                        <dt className="font-mono text-[11px] uppercase text-graphite">{t("research.lab")}</dt>
                        <dd className="m-0 text-sm">{l(research.lab ?? "")}</dd>
                        <dt className="pt-2 font-mono text-[11px] uppercase text-graphite">{t("research.advisor")}</dt>
                        <dd className="m-0 text-sm">{research.advisor}</dd>
                        <dt className="pt-2 font-mono text-[11px] uppercase text-graphite">{t("research.period")}</dt>
                        <dd className="m-0 font-mono text-sm">{formatPeriod(project.period, lang)}</dd>
                    </dl>
                </aside>
            </div>

            <nav aria-labelledby="h-earlier" className="flex flex-col border-t border-line-strong pt-7">
                <SectionLabel id="h-earlier" className="pb-3">
                    {t("research.earlier")}
                </SectionLabel>
                {earlierResearch.map((item) => (
                    <Link
                        key={item.slug}
                        to={APP_ROUTES.project(item.slug)}
                        className="row-hover -mx-2 flex flex-wrap gap-6 border-b border-line px-2 py-3.5 text-paper"
                    >
                        <span className="w-12 font-mono text-[13px] text-graphite">{item.period.start.slice(0, 4)}</span>
                        <span className="flex-1 text-[15px]">{l(item.title)}</span>
                        {item.metrics?.[0] && (
                            <span className="font-mono text-[13px] text-graphite">
                                {l(item.metrics[0].label)} {item.metrics[0].value}
                            </span>
                        )}
                    </Link>
                ))}
            </nav>
        </article>
    );
}

export default ResearchPage;
