import { withBasePath } from "../utils/withBasePath";
import type { Lang, Localized } from "./types";

type CvAsset = {
    path: string;
    filename: string;
};

export const profile = {
    fullName: "Lucas Galvão",
    legalName: "Lucas Cerqueira Galvão",
    citationName: "GALVÃO, L. C.",
    role: {
        pt: "Engenheiro de Dados · Pesquisador",
        en: "Data Engineer · Researcher",
    } satisfies Localized,
    location: "Santos, BR",
    timeZone: "America/Sao_Paulo",
    email: "lucas_galvao01@hotmail.com",
    social: {
        github: "https://github.com/LucasCerqueiraGalvao",
        githubHandle: "LucasCerqueiraGalvao",
        linkedin: "https://www.linkedin.com/in/lucas-cerqueira-galvao/",
        linkedinHandle: "in/lucas-cerqueira-galvao",
        /** Fill in with the public Lattes CV URL to show the link. */
        lattes: undefined as string | undefined,
    },
    cv: {
        pt: {
            path: "/cv/PT_Lucas_Galvao_CV_Data_Engineer.pdf",
            filename: "PT_Lucas_Galvao_CV_Data_Engineer.pdf",
        },
        en: {
            path: "/cv/EN_Lucas_Galvao_CV_Data_Engineer.pdf",
            filename: "EN_Lucas_Galvao_CV_Data_Engineer.pdf",
        },
    } satisfies Record<Lang, CvAsset>,
    /** Bump on every content update; shown in the footer and the Now block. */
    lastUpdated: "2026-11-27",
    version: "3.0",
};

export function getCvPath(lang: Lang): string {
    return withBasePath(profile.cv[lang].path);
}

export function getCvDownloadName(lang: Lang): string {
    return profile.cv[lang].filename;
}
