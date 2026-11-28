import { useCallback, useEffect, useRef, useState } from "react";
import { ButtonLink } from "../components/ui/Buttons";
import { getCvPath } from "../content/profile";
import { education } from "../content/education";
import { experiences, getCompanyPeriod } from "../content/experiences";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { formatPeriod } from "../utils/format";

const STEP_MS = 170;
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

function TimelineRow({
    index,
    lit,
    current,
    date,
    place,
    last,
    children,
}: {
    index: number;
    lit: number;
    current?: boolean;
    date: string;
    place?: string;
    last?: boolean;
    children: React.ReactNode;
}) {
    const on = index < lit;

    return (
        <li className="flex items-stretch">
            <div className="hidden flex-[0_0_172px] flex-col gap-1.5 pr-5 pt-0.5 text-right sm:flex">
                <span className="font-mono text-[13px] text-mist">{date}</span>
                {place && <span className="text-xs text-graphite">{place}</span>}
            </div>
            <div aria-hidden="true" className="flex flex-[0_0_24px] flex-col items-center">
                <span className="tl-dot" data-lit={on} data-current={Boolean(current)} />
                {!last && <span className="mt-1.5 w-px flex-1 bg-paper/[0.16]" />}
            </div>
            <div className="tl-body flex min-w-0 flex-1 flex-col pl-4 sm:pl-5" data-lit={on}>
                <span className="pb-1.5 font-mono text-xs text-graphite sm:hidden">
                    {date}
                    {place ? ` · ${place}` : ""}
                </span>
                {children}
            </div>
        </li>
    );
}

function ExperiencePage() {
    const { t, l, lang } = useLang();
    const { lit, play } = useSequence(TOTAL_DOTS);
    usePageMeta(t("experience.title"), t("experience.lede"));

    return (
        <div className="mx-auto flex max-w-[1040px] flex-col gap-16 px-5 pb-28 pt-16 md:px-8 md:pt-[88px]">
            <header className="flex flex-wrap items-end justify-between gap-8">
                <div className="flex max-w-[640px] flex-col gap-4">
                    <span className="eyebrow">{t("experience.eyebrow")}</span>
                    <h1 className="m-0 font-display text-[44px] font-normal leading-[1.05] tracking-[-0.02em] md:text-[56px]">
                        {t("experience.title")}
                    </h1>
                    <p className="m-0 text-[17px] leading-[1.65] text-graphite">{t("experience.lede")}</p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                    <ButtonLink to={getCvPath("en")} className="min-h-10 px-4 text-[13px]" download>
                        {t("experience.cvEn")}
                    </ButtonLink>
                    <ButtonLink to={getCvPath("pt")} variant="secondary" className="min-h-10 px-4 text-[13px]" download>
                        {t("experience.cvPt")}
                    </ButtonLink>
                    <button
                        type="button"
                        onClick={play}
                        className="min-h-10 rounded-[2px] border border-line-strong px-3.5 font-mono text-xs text-graphite transition-colors hover:text-paper"
                    >
                        {t("experience.replay")}
                    </button>
                </div>
            </header>

            <ol className="m-0 flex list-none flex-col p-0">
                {experiences.map((company, index) => {
                    const period = getCompanyPeriod(company);
                    return (
                        <TimelineRow
                            key={company.slug}
                            index={index}
                            lit={lit}
                            current={period.end === null}
                            date={formatPeriod(period, lang)}
                            place={l(company.place)}
                        >
                            <div className="flex flex-col pb-11">
                                <h2 className="m-0 font-display text-[28px] font-normal leading-[1.1]">{company.name}</h2>
                                <div className="flex flex-col gap-3.5 pt-3.5">
                                    {company.roles.map((role) => (
                                        <div key={role.start} className="flex gap-3">
                                            <span
                                                aria-hidden="true"
                                                className="mt-[7px] size-[7px] flex-none rounded-full border-[1.5px] border-paper/45"
                                            />
                                            <div className="flex min-w-0 flex-col gap-1.5">
                                                <span className="text-[15px] text-paper">
                                                    {l(role.title)}
                                                    {company.roles.length > 1 && (
                                                        <span className="font-mono text-xs text-graphite">
                                                            {" "}
                                                            · {formatPeriod({ start: role.start, end: role.end }, lang)}
                                                        </span>
                                                    )}
                                                </span>
                                                <span className="text-[15px] leading-[1.7] text-graphite">{l(role.summary)}</span>
                                                <details className="group">
                                                    <summary className="cursor-pointer list-none font-mono text-xs text-graphite hover:text-paper [&::-webkit-details-marker]:hidden">
                                                        <span className="inline-block transition-transform duration-200 group-open:rotate-90">›</span>{" "}
                                                        {t("experience.details")}
                                                    </summary>
                                                    <ul className="m-0 mt-2.5 flex list-none flex-col gap-2 border-l border-line-strong p-0 pl-4">
                                                        {l(role.highlights)
                                                            .split("\n")
                                                            .map((line) => (
                                                                <li key={line} className="text-sm leading-[1.65] text-mist">
                                                                    {line}
                                                                </li>
                                                            ))}
                                                    </ul>
                                                </details>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {company.metrics.length > 0 && (
                                    <div className="flex flex-wrap gap-8 pt-[18px]">
                                        {company.metrics.map((metric) => (
                                            <span key={metric.value} className="flex flex-col gap-0.5">
                                                <span className="font-mono text-[22px]">{metric.value}</span>
                                                <span className="text-xs text-graphite">{l(metric.label)}</span>
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <span className="pt-4 font-mono text-xs text-graphite">{company.stack.join(" · ")}</span>
                            </div>
                        </TimelineRow>
                    );
                })}
            </ol>

            <section aria-labelledby="h-edu" className="flex flex-col gap-5">
                <h2 id="h-edu" className="m-0 font-display text-[32px] font-normal">
                    {t("experience.education")}
                </h2>
                <ol className="m-0 flex list-none flex-col p-0">
                    {education.map((item, index) => (
                        <TimelineRow
                            key={item.id}
                            index={experiences.length + index}
                            lit={lit}
                            current={item.current}
                            date={l(item.period)}
                            last={index === education.length - 1}
                        >
                            <div className="flex flex-col gap-1 pb-7">
                                <span className="text-base">{l(item.title)}</span>
                                <span className="text-sm text-graphite">{l(item.school)}</span>
                                {item.note && <span className="pt-1 text-[13px] leading-[1.6] text-graphite">{l(item.note)}</span>}
                            </div>
                        </TimelineRow>
                    ))}
                </ol>
            </section>
        </div>
    );
}

export default ExperiencePage;
