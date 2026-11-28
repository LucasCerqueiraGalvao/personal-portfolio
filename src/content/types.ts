export type Lang = "pt" | "en";

export type Localized = {
    pt: string;
    en: string;
};

/** Plain strings are language-neutral (names, stacks, numbers). */
export type Text = string | Localized;

export function localize(text: Text, lang: Lang): string {
    return typeof text === "string" ? text : text[lang] ?? text.en;
}

/** `YYYY` or `YYYY-MM`. */
export type MonthDate = `${number}` | `${number}-${number}`;

export type Period = {
    start: MonthDate;
    /** `null` means ongoing. Omit for a single point in time. */
    end?: MonthDate | null;
};

export type ProjectKind = "research" | "professional" | "personal" | "academic";

export type ProjectCategory =
    | "research"
    | "data"
    | "automation"
    | "analytics"
    | "academic"
    | "tooling";

export type ProjectStatus = "production" | "research" | "prototype" | "done" | "proposal";

/** public = code linked · private = described without code · nda = described without the client. */
export type ProjectVisibility = "public" | "private" | "nda";

export type Fact = {
    label: Text;
    value: Text;
    mono?: boolean;
};

export type Metric = {
    value: string;
    label: Text;
    /** Still to be measured: rendered muted. */
    pending?: boolean;
};

export type ArchitectureColumn = {
    label: Text;
    nodes: { label: Text; highlight?: boolean }[];
};

export type Architecture = {
    columns: ArchitectureColumn[];
    caption: Text;
};

export type ProjectLinks = {
    repo?: string;
    demo?: string;
    paper?: string;
    slides?: string;
    docs?: string;
};

export type ResearchDetails = {
    authors: string;
    affiliation: Text;
    advisor?: string;
    lab?: Text;
    funding?: string;
    award?: Text;
    question: Text;
    setup: Fact[];
    finding: Text;
    meaning: Text;
    citation: string;
    notes: Text[];
};

export type Project = {
    slug: string;
    title: Text;
    /** One line, used on cards and in the index. */
    summary: Text;
    /** Opening paragraph of the case study. */
    intro?: Text;
    kind: ProjectKind;
    category: ProjectCategory;
    /** Short label under the title in the index, e.g. "Data warehouse". */
    type: Text;
    org: Text;
    role?: Text;
    team?: Text;
    period: Period;
    status: ProjectStatus;
    visibility: ProjectVisibility;
    stack: string[];
    /** Short mono line at the bottom of a home card. */
    cardNote?: Text;
    facts?: Fact[];
    metrics?: Metric[];
    architecture?: Architecture;
    problem?: Text;
    approach?: Text;
    impact?: Text;
    research?: ResearchDetails;
    links?: ProjectLinks;
    related?: string[];
    featured?: boolean;
    /** Ready to be filled later; hidden in production builds. */
    draft?: boolean;
};

export type PublicationType = "full-paper" | "abstract";

export type Publication = {
    id: string;
    type: PublicationType;
    year: number;
    title: string;
    /** Short English gloss shown under the original Portuguese title. */
    gloss?: Localized;
    citation: string;
    venue: Text;
    note?: Text;
    award?: Text;
    project?: string;
    pdf?: string;
};

export type Talk = {
    year: number;
    title: Text;
    venue: string;
};

export type Award = {
    year: number;
    title: Text;
    detail?: Text;
    result: Text;
    highlight?: "signal" | "paper";
    link?: string;
};

export type EducationItem = {
    id: string;
    period: Text;
    title: Text;
    school: Text;
    current?: boolean;
    note?: Text;
};

export type NowItem = {
    title: Text;
    detail: Text;
};

export type Tool = {
    initial: string;
    name: string;
};
