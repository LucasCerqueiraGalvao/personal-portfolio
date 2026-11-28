import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import ptTranslation from "../locales/pt.json";
import enTranslation from "../locales/en.json";

i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: "en",
        supportedLngs: ["en", "pt"],
        nonExplicitSupportedLngs: true,
        interpolation: {
            escapeValue: false,
        },
        resources: {
            en: { translation: enTranslation },
            pt: { translation: ptTranslation },
        },
    });

i18n.on("languageChanged", (language) => {
    document.documentElement.lang = language.startsWith("pt") ? "pt-BR" : "en";
});

export default i18n;
