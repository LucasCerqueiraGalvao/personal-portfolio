import { motion, useIsPresent } from "framer-motion";
import { FieldBackground } from "../components/FieldBackground";
import { ButtonLink } from "../components/ui/Buttons";
import { HEADER_HEIGHT } from "../config/layout";
import { APP_ROUTES } from "../config/routes";
import { profile } from "../content/profile";
import { useIntro } from "../hooks/useIntro";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { useTypewriter } from "../hooks/useTypewriter";
import { riseIn, stagger } from "../utils/motion";

const PHRASES = {
    pt: ["Engenheiro de Dados", "Pesquisador em IA", "Pipelines · Warehouses · Transformers"],
    en: ["Data Engineer", "AI Researcher", "Pipelines · Warehouses · Transformers"],
};

function HomePage() {
    const { t, lang } = useLang();
    usePageMeta(undefined, t("meta.description"));
    const typed = useTypewriter(PHRASES[lang]);
    // The text waits for the splash to clear, and steps aside first when the page is leaving.
    const intro = useIntro();
    const present = useIsPresent();

    return (
        <section
            className="relative isolate flex flex-1 select-none items-center overflow-hidden"
            style={{ minHeight: `calc(100svh - ${HEADER_HEIGHT}px)` }}
        >
            <FieldBackground leaving={!present} />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_80%_20%,rgb(var(--glow-rgb)/var(--glow-bg))_0%,transparent_70%)]"
            />
            {/* Keeps the text readable over the particles: from the left on wide screens, a soft band on phones. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_15%,rgb(var(--ink-rgb)/0.45)_45%,transparent_70%)] md:bg-[linear-gradient(90deg,rgb(var(--ink-rgb)/0.92)_0%,rgb(var(--ink-rgb)/0.55)_45%,transparent_75%)]"
            />

            <motion.div
                className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-5 py-16 md:px-8"
                initial="hidden"
                animate={intro ? "hidden" : present ? "show" : "leave"}
                variants={{ ...stagger(0.12, 0.1), leave: { opacity: 0, transition: { duration: 0.25 } } }}
            >
                <motion.span variants={riseIn} className="eyebrow flex items-center gap-2.5">
                    <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_rgb(255_0_0/0.8)]" />
                    {profile.location}
                </motion.span>

                <motion.h1
                    variants={riseIn}
                    className="m-0 font-display text-[64px] font-normal leading-[0.95] tracking-[-0.03em] sm:text-[88px] lg:text-[112px]"
                >
                    {profile.fullName}
                </motion.h1>

                <motion.p variants={riseIn} className="m-0 min-h-14 font-mono text-base leading-7 text-mist sm:min-h-8 sm:text-lg md:text-xl" aria-label={PHRASES[lang].join(", ")}>
                    <span aria-hidden="true">
                        {typed}
                        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-signal" />
                    </span>
                </motion.p>

                <motion.p variants={riseIn} className="m-0 max-w-md text-base leading-relaxed text-graphite md:text-lg">
                    {t("home.tagline")}
                </motion.p>

                <motion.div variants={riseIn} className="flex flex-wrap gap-3 pt-2">
                    <ButtonLink to={APP_ROUTES.projects}>{t("home.seeWork")}</ButtonLink>
                    <ButtonLink to={APP_ROUTES.research} variant="secondary">
                        {t("home.readResearch")}
                    </ButtonLink>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default HomePage;
