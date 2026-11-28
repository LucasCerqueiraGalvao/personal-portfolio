import { withBasePath } from "../utils/withBasePath";
import type { Lang, Localized } from "./types";

type CvAsset = {
    path: string;
    filename: string;
};

export type SocialKey = "linkedin" | "github" | "lattes" | "whatsapp" | "email";

export type SocialLink = {
    key: SocialKey;
    label: string;
    href: string;
    /** Visible text on the contact page. */
    handle: string;
};

/** Displayed without the tilde so the name reads the same in every language. */
export const profile = {
    fullName: "Lucas Galvao",
    legalName: "Lucas Cerqueira Galvao",
    citationName: "GALVÃO, L. C.",
    role: {
        pt: "Engenheiro de Dados · Pesquisador",
        en: "Data Engineer · Researcher",
    } satisfies Localized,
    location: "Santos, BR",
    timeZone: "America/Sao_Paulo",
    email: "clucas.galvao@gmail.com",
    whatsapp: { display: "+55 13 98878-1000", number: "5513988781000" },
    social: {
        github: "https://github.com/LucasCerqueiraGalvao",
        linkedin: "https://www.linkedin.com/in/lucas-cerqueira-galvao/",
        lattes: "https://busca-cv-lattes.cnpq.br/curriculo/9165696256451292",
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
    /** Bump on every content update; shown in the footer. */
    lastUpdated: "2026-11-28",
    version: "3.1",
};

/** Order is the order of the icons in the sidebar and on the contact page. */
export const SOCIAL_LINKS: SocialLink[] = [
    { key: "linkedin", label: "LinkedIn", href: profile.social.linkedin, handle: "in/lucas-cerqueira-galvao" },
    { key: "github", label: "GitHub", href: profile.social.github, handle: "LucasCerqueiraGalvao" },
    { key: "lattes", label: "Lattes", href: profile.social.lattes, handle: "Currículo Lattes" },
    {
        key: "whatsapp",
        label: "WhatsApp",
        href: `https://wa.me/${profile.whatsapp.number}`,
        handle: profile.whatsapp.display,
    },
    { key: "email", label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
];

export function getCvPath(lang: Lang): string {
    return withBasePath(profile.cv[lang].path);
}

export function getCvDownloadName(lang: Lang): string {
    return profile.cv[lang].filename;
}
