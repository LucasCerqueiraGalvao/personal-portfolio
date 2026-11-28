import type { Lang, MonthDate, Period } from "../content/types";

const LOCALE: Record<Lang, string> = { pt: "pt-BR", en: "en-US" };
const NOW_LABEL: Record<Lang, string> = { pt: "agora", en: "now" };

export function formatMonth(date: MonthDate, lang: Lang): string {
    const [year, month] = date.split("-");
    if (!month) return year;

    const label = new Intl.DateTimeFormat(LOCALE[lang], { month: "short", timeZone: "UTC" })
        .format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)))
        .replace(".", "")
        .toLowerCase();

    return `${label} ${year}`;
}

export function formatPeriod(period: Period, lang: Lang, options: { yearOnly?: boolean } = {}): string {
    const format = (date: MonthDate) => (options.yearOnly ? date.slice(0, 4) : formatMonth(date, lang));
    const start = format(period.start);

    if (period.end === undefined) return start;
    if (period.end === null) return `${start} → ${NOW_LABEL[lang]}`;

    const end = format(period.end);
    return start === end ? start : `${start} → ${end}`;
}

export function periodYear(period: Period): string {
    return (period.end ?? period.start).slice(0, 4);
}

export function formatDate(isoDate: string, lang: Lang): string {
    // en-GB keeps the day first ("27 nov 2026"), matching the Portuguese order.
    return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : LOCALE.pt, {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    })
        .format(new Date(`${isoDate}T00:00:00Z`))
        .replace(/\./g, "")
        .replace(/ de /g, " ")
        .toLowerCase();
}
