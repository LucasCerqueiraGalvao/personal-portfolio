import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { APP_ROUTES } from "../config/routes";
import { education } from "../content/education";
import { experiences, getCompanyPeriod } from "../content/experiences";
import { toolbox } from "../content/now";
import { awards } from "../content/publications";
import { projectsForCompany } from "../content/projects";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { formatPeriod } from "../utils/format";
import { riseIn, stagger } from "../utils/motion";

const STEP_MS = 160;
const TOTAL_DOTS = experiences.length + education.length;

/** Lights the timeline LEDs one after another; reduced motion lights them all at once. */
function useSequence(total: number) {
    const reducedMotion = useReducedMotion();
    const [lit, setLit] = useState(reducedMotion ? total : 0);
    const timer = useRef<number | null>(null);

    const play = useCallback(() => {
        if (timer.current) window.clearInterval(timer.current);
        if (reducedMotion) {
            setLit(total);
            return;
        }
        setLit(0);
        timer.current = window.setInterval(() => {
            setLit((current) => {
                if (current + 1 >= total && timer.current) {
                    window.clearInterval(timer.current);
                    timer.current = null;
                }
                return current + 1;
            });
        }, STEP_MS);
    }, [reducedMotion, total]);

    useEffect(() => {
        play();
        return () => {
            if (timer.current) window.clearInterval(timer.current);
        };
    }, [play]);

    return { lit, play };
}

function Dot({ on, current, last }: { on: boolean; current?: boolean; last?: boolean }) {
    return (
        <div aria-hidden="true" className="flex flex-[0_0_20px] flex-col items-center">
            <span className="tl-dot" data-lit={on} data-current={Boolean(current)} />
            {!last && <span className="mt-1.5 w-px flex-1 bg-paper/[0.16]" />}
        </div>
    );
}

function ExperiencePage() {
    const { t, l, lang } = useLang();
    const { lit, play } = useSequence(TOTAL_DOTS);
    usePageMeta(t("experience.title"), t("experience.lede"));

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-5 pb-24 pt-12 md:px-8 md:pt-16">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-3">
                    <span className="eyebrow">{t("experience.eyebrow")}</span>
                    <h1 className="m-0 font-display text-[44px] font-normal leading-none tracking-[-0.02em] md:text-[56px]">
                        {t("experience.title")}
                    </h1>
                </div>
                <button
                    type="button"
                    onClick={play}
                    className="min-h-9 rounded-full border border-line-strong px-3.5 font-mono text-xs text-graphite transition-colors hover:text-paper"
                >
                    {t("experience.replay")}
                </button>
            </header>

            <ol className="m-0 flex list-none flex-col p-0">
                {experiences.map((company, index) => {
                    const period = getCompanyPeriod(company);
                    const count = projectsForCompany(company.slug).length;
                    const on = index < lit;
                    return (
                        <li key={company.slug} className="flex items-stretch gap-4">
                            <Dot on={on} current={period.end === null} />
                            <div className="tl-body min-w-0 flex-1 pb-4" data-lit={on}>
                                <Link
                                    to={APP_ROUTES.company(company.slug)}
                                    className="group -mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-[6px] border border-transparent px-4 py-3 transition-all duration-300 hover:border-line-strong hover:bg-furniture hover:shadow-[inset_0_0_60px_rgb(var(--glow-rgb)/var(--glow-bg))]"
                                >
                                    <div className="flex min-w-0 flex-col gap-1">
                                        <span className="font-mono text-xs text-graphite">
                                            {formatPeriod(period, lang)} · {l(company.place)}
                                        </span>
                                        <span className="font-display text-[28px] leading-tight text-paper">{company.name}</span>
                                        <span className="text-sm text-mist">
                                            {[...company.roles].reverse().map((role) => l(role.title)).join(" → ")}
                                        </span>
                                    </div>
                                    <span className="flex items-center gap-3 font-mono text-xs text-graphite">
                                        {count > 0 && t("company.projects", { count })}
                                        <span className="text-lg text-paper transition-transform duration-300 group-hover:translate-x-1">→</span>
                                    </span>
                                </Link>
                            </div>
                        </li>
                    );
                })}
            </ol>

            <section aria-labelledby="h-edu" className="flex flex-col gap-6">
                <h2 id="h-edu" className="eyebrow m-0 font-normal">
                    {t("experience.education")}
                </h2>
                <ol className="m-0 flex list-none flex-col p-0">
                    {education.map((item, index) => {
                        const on = experiences.length + index < lit;
                        return (
                            <li key={item.id} className="flex items-stretch gap-4">
                                <Dot on={on} current={item.current} last={index === education.length - 1} />
                                <div className="tl-body flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-6" data-lit={on}>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-base text-paper">{l(item.title)}</span>
                                        <span className="text-sm text-graphite">{l(item.school)}</span>
                                        {item.note && <span className="max-w-xl pt-1 text-[13px] leading-relaxed text-graphite">{l(item.note)}</span>}
                                    </div>
                                    <span className="font-mono text-xs text-mist">{l(item.period)}</span>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </section>

            <section aria-labelledby="h-awards" className="flex flex-col">
                <h2 id="h-awards" className="eyebrow m-0 mb-3 font-normal">
                    {t("experience.awards")}
                </h2>
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.05)}>
                    {awards.map((award) => {
                        const title = (
                            <>
                                {l(award.title)}
                                {award.detail && <span className="text-graphite"> · {l(award.detail)}</span>}
                            </>
                        );
                        return (
                            <motion.div
                                variants={riseIn}
                                key={`${award.year}-${l(award.title)}`}
                                className="flex items-baseline gap-4 border-t border-line py-3"
                            >
                                <span className="w-10 flex-none font-mono text-xs text-graphite">{award.year}</span>
                                <span className="flex-1 text-sm text-paper">
                                    {award.link ? (
                                        <a href={award.link} target="_blank" rel="noreferrer" className="link">
                                            {title}
                                        </a>
                                    ) : (
                                        title
                                    )}
                                </span>
                                <span
                                    className={`font-mono text-sm ${
                                        award.highlight === "signal" ? "text-signal" : award.highlight === "paper" ? "text-paper" : "text-graphite"
                                    }`}
                                >
                                    {l(award.result)}
                                </span>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </section>

            <section aria-labelledby="h-tools" className="flex flex-col gap-5">
                <h2 id="h-tools" className="eyebrow m-0 font-normal">
                    {t("experience.toolbox")}
                </h2>
                <ul className="m-0 grid list-none grid-cols-4 gap-px overflow-hidden rounded-[6px] border border-line bg-line p-0 sm:grid-cols-6 lg:grid-cols-11">
                    {toolbox.map((tool) => (
                        <li key={tool.name} className="group flex flex-col gap-2 bg-ink px-3 py-5 last:col-span-2 sm:px-4 lg:last:col-span-1 transition-colors duration-300 hover:bg-furniture">
                            <span aria-hidden="true" className="font-script text-5xl leading-none transition-colors duration-300 group-hover:text-signal">
                                {tool.initial}
                            </span>
                            <span className="font-mono text-[11px] text-graphite">{tool.name}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default ExperiencePage;
