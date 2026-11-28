import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { localize, type Lang, type Text } from "../content/types";

export function useLang() {
    const { t, i18n } = useTranslation();
    const lang: Lang = (i18n.resolvedLanguage ?? i18n.language ?? "en").startsWith("pt") ? "pt" : "en";
    const l = useCallback((text: Text) => localize(text, lang), [lang]);
    const toggle = useCallback(() => {
        void i18n.changeLanguage(lang === "pt" ? "en" : "pt");
    }, [i18n, lang]);

    return { t, lang, l, toggle };
}
