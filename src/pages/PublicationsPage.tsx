import { Trans } from "react-i18next";
import { ButtonLink, CopyButton } from "../components/ui/Buttons";
import { SectionLabel } from "../components/ui/Figure";
import { Led } from "../components/ui/Status";
import { getProject, projectHref } from "../content/projects";
import { profile } from "../content/profile";
import { awards, publications, talks } from "../content/publications";
import type { Publication } from "../content/types";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";

function PublicationRow({ publication, first }: { publication: Publication; first: boolean }) {
    const { t, l, lang } = useLang();
    const project = publication.project ? getProject(publication.project) : undefined;
    const fullCitation = `${publication.citation} ${publication.title}. ${l(publication.venue)}`;

    return (
        <div className={`flex flex-wrap gap-x-7 gap-y-3 border-t py-[22px] ${first ? "border-line-strong" : "border-line"}`}>
            <span className="w-12 font-mono text-[13px] text-graphite">{publication.year}</span>
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-2">
                <span className="font-display text-xl leading-[1.3] md:text-[22px]" lang="pt-BR">
                    {publication.title}
                </span>
                {publication.gloss && lang === "en" && (
                    <span className="text-sm italic leading-[1.5] text-mist">{l(publication.gloss)}</span>
                )}
                <span className="text-sm leading-[1.6] text-graphite">
                    {publication.citation} {l(publication.venue)}
                </span>
                {publication.note && <span className="font-mono text-xs text-graphite">{l(publication.note)}</span>}
                {publication.award && (
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-paper">
                        <Led variant="on" />
                        {l(publication.award)}
                    </span>
                )}
            </div>
            <div className="flex items-start gap-2">
                {project && (
                    <ButtonLink to={projectHref(project)} variant="quiet" className="text-paper">
                        {t("publications.caseStudy")}
                    </ButtonLink>
                )}
                {publication.pdf && (
                    <ButtonLink to={publication.pdf} variant="quiet" className="text-paper">
                        PDF
                    </ButtonLink>
                )}
                <CopyButton text={fullCitation} label={t("publications.cite")} copiedLabel={t("publications.copied")} />
            </div>
        </div>
    );
}

function PublicationsPage() {
    const { t, l } = useLang();
    usePageMeta(t("nav.publications"), t("publications.lede"));
    const fullPapers = publications.filter((publication) => publication.type === "full-paper");
    const abstracts = publications.filter((publication) => publication.type === "abstract");

    return (
        <div className="mx-auto flex max-w-[1040px] flex-col gap-16 px-5 pb-28 pt-16 md:px-8 md:pt-[88px]">
            <header className="flex max-w-[700px] flex-col gap-4">
                <span className="eyebrow">{t("publications.eyebrow")}</span>
                <h1 className="m-0 font-display text-[44px] font-normal leading-[1.05] tracking-[-0.02em] md:text-[56px]">
                    {t("publications.title")}
                </h1>
                <p className="m-0 text-[17px] leading-[1.65] text-graphite">
                    {t("publications.lede")}{" "}
                    {profile.social.lattes && (
                        <Trans
                            i18nKey="publications.ledeLattes"
                            components={{ a: <a href={profile.social.lattes} target="_blank" rel="noreferrer" className="link" /> }}
                        />
                    )}
                </p>
            </header>

            <section aria-labelledby="h-papers" className="flex flex-col">
                <SectionLabel id="h-papers" className="mb-2">
                    {t("publications.fullPapers")}
                </SectionLabel>
                {fullPapers.map((publication, index) => (
                    <PublicationRow key={publication.id} publication={publication} first={index === 0} />
                ))}
            </section>

            <section aria-labelledby="h-abs" className="flex flex-col">
                <SectionLabel id="h-abs" className="mb-2">
                    {t("publications.abstracts")}
                </SectionLabel>
                {abstracts.map((publication, index) => (
                    <PublicationRow key={publication.id} publication={publication} first={index === 0} />
                ))}
            </section>

            <div className="flex flex-wrap gap-14">
                <section aria-labelledby="h-talks" className="flex min-w-0 flex-[1_1_380px] flex-col">
                    <SectionLabel id="h-talks" className="mb-2">
                        {t("publications.talks")}
                    </SectionLabel>
                    {talks.map((talk, index) => (
                        <div
                            key={talk.year}
                            className={`flex gap-5 border-t py-4 ${index === 0 ? "border-line-strong" : "border-line"}`}
                        >
                            <span className="w-11 flex-none font-mono text-[13px] text-graphite">{talk.year}</span>
                            <span className="text-[15px] leading-normal">
                                {l(talk.title)} · <span className="text-graphite">{talk.venue}</span>
                            </span>
                        </div>
                    ))}
                </section>

                <section aria-labelledby="h-awards" className="flex min-w-0 flex-[1_1_380px] flex-col">
                    <SectionLabel id="h-awards" className="mb-2">
                        {t("publications.awards")}
                    </SectionLabel>
                    {awards.map((award, index) => {
                        const title = (
                            <>
                                {l(award.title)}
                                {award.detail && <span className="text-graphite"> · {l(award.detail)}</span>}
                            </>
                        );
                        return (
                            <div
                                key={`${award.year}-${l(award.title)}`}
                                className={`flex gap-5 border-t py-4 ${index === 0 ? "border-line-strong" : "border-line"}`}
                            >
                                <span className="w-11 flex-none font-mono text-[13px] text-graphite">{award.year}</span>
                                <span className="flex-1 text-[15px] leading-normal">
                                    {award.link ? (
                                        <a href={award.link} target="_blank" rel="noreferrer" className="link">
                                            {title}
                                        </a>
                                    ) : (
                                        title
                                    )}
                                </span>
                                <span
                                    className={`font-mono text-[13px] ${
                                        award.highlight === "signal"
                                            ? "text-signal"
                                            : award.highlight === "paper"
                                              ? "text-paper"
                                              : "text-graphite"
                                    }`}
                                >
                                    {l(award.result)}
                                </span>
                            </div>
                        );
                    })}
                </section>
            </div>
        </div>
    );
}

export default PublicationsPage;
