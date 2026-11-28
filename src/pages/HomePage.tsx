import { Link } from "react-router-dom";
import { Trans } from "react-i18next";
import { TradeoffBars } from "../components/research/SpeedQualityChart";
import { ButtonLink } from "../components/ui/Buttons";
import { Figure, SectionLabel } from "../components/ui/Figure";
import { Badge, Led } from "../components/ui/Status";
import { statusLed } from "../utils/status";
import { APP_ROUTES } from "../config/routes";
import { now, toolbox } from "../content/now";
import { profile } from "../content/profile";
import { selectedWork } from "../content/projects";
import { awards, publications } from "../content/publications";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { formatDate, periodYear } from "../utils/format";

const SECTION = "mx-auto max-w-[1200px] px-5 md:px-8";

function HomePage() {
    const { t, l, lang } = useLang();
    usePageMeta(undefined, t("meta.description"));

    const recognition = [
        { year: 2026, text: l(awards[0].title) + " · " + l(awards[0].detail ?? ""), result: l(awards[0].result) },
        { year: publications[0].year, text: l({ pt: "Artigo completo · IV MAP UNISANTOS", en: "Full paper · IV MAP UNISANTOS" }) },
        { year: 2024, text: l(awards[3].title), result: l(awards[3].result) },
    ];

    return (
        <>
            <section className="bg-[radial-gradient(ellipse_60%_70%_at_85%_0%,rgb(51_0_0/0.9)_0%,rgb(10_7_7/0)_70%)]">
                <div className={`${SECTION} flex flex-wrap items-start gap-16 pb-20 pt-16 md:pb-24 md:pt-28`}>
                    <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
                        <div className="eyebrow flex items-center gap-2.5 text-[13px]">
                            <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_rgb(255_0_0/0.7)]" />
                            {t("home.eyebrow")}
                        </div>
                        <h1 className="m-0 font-display text-[44px] font-normal leading-[1.04] tracking-[-0.02em] text-balance md:text-[68px]">
                            <Trans i18nKey="home.title" components={{ em: <em /> }} />
                        </h1>
                        <p className="m-0 max-w-[640px] text-lg leading-[1.65] text-graphite">{t("home.lede")}</p>
                        <div className="flex flex-wrap gap-3 pt-2">
                            <ButtonLink to={APP_ROUTES.research}>{t("home.readResearch")}</ButtonLink>
                            <ButtonLink to={APP_ROUTES.projects} variant="secondary">
                                {t("home.seeWork")}
                            </ButtonLink>
                        </div>
                    </div>

                    <aside
                        aria-label={t("home.now")}
                        className="flex min-w-0 flex-[1_1_300px] flex-col gap-[18px] border-l border-line-strong pl-7"
                    >
                        <div className="flex items-baseline justify-between">
                            <span className="eyebrow text-paper">{t("home.now")}</span>
                            <span className="font-mono text-[11px] text-graphite">
                                {t("home.updated", { date: formatDate(profile.lastUpdated, lang) })}
                            </span>
                        </div>
                        {now.map((item) => (
                            <div key={l(item.title)} className="flex flex-col gap-1">
                                <span className="text-[15px]">{l(item.title)}</span>
                                <span className="text-[13px] leading-normal text-graphite">{l(item.detail)}</span>
                            </div>
                        ))}
                    </aside>
                </div>
            </section>

            <section aria-labelledby="h-research" className="border-t border-line">
                <div className={`${SECTION} flex flex-wrap gap-16 py-20 md:py-24`}>
                    <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-[22px]">
                        <span className="eyebrow">{t("home.researchEyebrow")}</span>
                        <h2 id="h-research" className="m-0 font-display text-[34px] font-normal leading-[1.1] tracking-[-0.015em] md:text-[44px]">
                            {t("home.researchTitle")}
                        </h2>
                        <p className="m-0 max-w-[620px] text-[17px] leading-[1.7] text-graphite">{t("home.researchBody")}</p>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <Badge variant="ring">{t("home.ongoing")}</Badge>
                            <span className="text-[13px] text-graphite">
                                {l({
                                    pt: "2º lugar, Melhores Artigos · I Simpósio de Ciência de Dados das FATECs, 2026",
                                    en: "2nd place, Best Papers · I Simpósio de Ciência de Dados das FATECs, 2026",
                                })}
                            </span>
                        </div>
                        <Link to={APP_ROUTES.research} className="link-rule self-start text-sm">
                            {t("home.readCase")}
                        </Link>
                    </div>
                    <Figure number={1} caption={t("home.fig1Caption")} className="flex-[1_1_380px]">
                        <TradeoffBars />
                    </Figure>
                </div>
            </section>

            <section aria-labelledby="h-work" className="border-t border-line">
                <div className={`${SECTION} flex flex-col gap-9 py-20 md:py-24`}>
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div className="flex flex-col gap-3.5">
                            <span className="eyebrow">{t("home.workEyebrow")}</span>
                            <h2 id="h-work" className="m-0 font-display text-[34px] font-normal leading-[1.1] tracking-[-0.015em] md:text-[44px]">
                                {t("home.workTitle")}
                            </h2>
                        </div>
                        <Link to={APP_ROUTES.projects} className="link-rule text-sm">
                            {t("home.allProjects")}
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
                        {selectedWork.map((project) => (
                            <Link
                                key={project.slug}
                                to={APP_ROUTES.project(project.slug)}
                                className="glow-hover flex min-h-[240px] flex-col gap-4 bg-ink p-7 text-paper"
                            >
                                <div className="flex justify-between gap-3 font-mono text-[11px] uppercase text-graphite">
                                    <span>
                                        {l(project.org)} · {periodYear(project.period)}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <Led variant={statusLed(project.status)} className="size-1.5" />
                                        {project.status === "production"
                                            ? "PROD"
                                            : project.visibility === "public"
                                              ? t("status.public")
                                              : t(`status.${project.status}`)}
                                    </span>
                                </div>
                                <span className="font-display text-2xl leading-[1.2]">{l(project.title)}</span>
                                <span className="text-sm leading-[1.55] text-graphite">{l(project.summary)}</span>
                                {project.cardNote && <span className="mt-auto font-mono text-[13px]">{l(project.cardNote)}</span>}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section aria-labelledby="h-tools" className="border-t border-line">
                <div className={`${SECTION} flex flex-col gap-8 py-20`}>
                    <div className="flex flex-col gap-3.5">
                        <span className="eyebrow">{t("home.toolboxEyebrow")}</span>
                        <h2 id="h-tools" className="m-0 font-display text-[28px] font-normal leading-[1.15] md:text-[32px]">
                            {t("home.toolboxTitle")}
                        </h2>
                    </div>
                    <ul className="m-0 grid list-none grid-cols-4 gap-px border border-line bg-line p-0 md:grid-cols-8">
                        {toolbox.map((tool) => (
                            <li key={tool.name} className="flex flex-col gap-2.5 bg-ink px-4 py-5 md:py-6">
                                <span aria-hidden="true" className="font-script text-5xl leading-none md:text-[64px]">
                                    {tool.initial}
                                </span>
                                <span className="font-mono text-xs text-graphite">{tool.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section aria-labelledby="h-rec" className="border-t border-line">
                <div className={`${SECTION} flex flex-wrap items-baseline gap-12 py-16 md:py-[72px]`}>
                    <SectionLabel id="h-rec" className="flex-[0_0_180px]">
                        {t("home.recognitionEyebrow")}
                    </SectionLabel>
                    <div className="flex flex-[1_1_520px] flex-col">
                        {recognition.map((item) => (
                            <div key={item.text} className="flex flex-wrap gap-6 border-b border-line py-4">
                                <span className="w-14 font-mono text-[13px] text-graphite">{item.year}</span>
                                <span className="flex-1 text-[15px]">
                                    {item.result ? `${item.result} · ` : ""}
                                    {item.text}
                                </span>
                            </div>
                        ))}
                        <Link to={APP_ROUTES.publications} className="link self-start pt-5 text-sm">
                            {t("home.allRecognition")}
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

export default HomePage;
