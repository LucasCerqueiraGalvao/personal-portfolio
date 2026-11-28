import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HEADER_HEIGHT } from "../config/layout";
import { APP_ROUTES, NAV_ITEMS } from "../config/routes";
import { getCvDownloadName, getCvPath, SOCIAL_LINKS } from "../content/profile";
import { useLang } from "../hooks/useLang";
import { useSound } from "../hooks/useSound";
import { useTheme } from "../hooks/useTheme";
import { replayIntro } from "../utils/intro";
import { withBasePath } from "../utils/withBasePath";
import { SocialIcon } from "./social-icons/SocialIcon";
import { Monogram } from "./ui/Monogram";

function LanguageToggle() {
    const { t, lang, toggle } = useLang();
    const next = lang === "pt" ? "en" : "pt";

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={t("nav.switchLanguage")}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-line-strong px-3 font-mono text-[11px] tracking-[0.12em] text-mist transition-colors duration-200 hover:border-line-bold hover:text-paper"
        >
            <img
                src={withBasePath(`/images/flags/${next === "pt" ? "br" : "us"}.svg`)}
                alt=""
                className="size-4 rounded-full object-cover"
            />
            {next.toUpperCase()}
        </button>
    );
}

/** Moon while dark, sun while light; the icon turns as it swaps. */
function ThemeToggle() {
    const { t } = useLang();
    const { theme, toggle } = useTheme();

    return (
        <button
            type="button"
            onClick={toggle}
            data-sound="switch"
            aria-label={theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")}
            title={theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")}
            className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-line-strong text-mist transition-colors duration-200 hover:border-line-bold hover:text-paper"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.svg
                    key={theme}
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.22 }}
                >
                    {theme === "dark" ? (
                        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
                    ) : (
                        <>
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                        </>
                    )}
                </motion.svg>
            </AnimatePresence>
        </button>
    );
}

function SoundToggle() {
    const { t } = useLang();
    const { on, toggle } = useSound();

    return (
        <button
            type="button"
            onClick={toggle}
            data-sound="none"
            aria-pressed={on}
            aria-label={on ? t("nav.soundOff") : t("nav.soundOn")}
            title={on ? t("nav.soundOff") : t("nav.soundOn")}
            className="relative inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-mist transition-colors duration-200 hover:border-line-bold hover:text-paper"
        >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fillOpacity="0.15" />
                <motion.path
                    d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"
                    initial={false}
                    animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                />
                <motion.path
                    d="M16 9.5l5 5M21 9.5l-5 5"
                    initial={false}
                    animate={{ pathLength: on ? 0 : 1, opacity: on ? 0 : 1 }}
                    transition={{ duration: 0.3 }}
                />
            </svg>
        </button>
    );
}

function CvButton({ className = "" }: { className?: string }) {
    const { t, lang } = useLang();

    return (
        <a
            href={getCvPath(lang)}
            download={getCvDownloadName(lang)}
            className={`inline-flex h-9 items-center justify-center gap-2 rounded-full border border-paper/30 px-4 text-[11px] uppercase tracking-[0.16em] text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-signal hover:shadow-[0_0_18px_rgb(255_0_0/0.35)] ${className}`}
        >
            {t("nav.downloadCv")}
            <span aria-hidden="true">↓</span>
        </a>
    );
}

function TopNav() {
    const { t } = useLang();
    const [menuOpen, setMenuOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [menuOpen]);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/40 backdrop-blur-lg" style={{ height: HEADER_HEIGHT }}>
                <nav aria-label={t("nav.main")} className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-8">
                    <Link
                        to={APP_ROUTES.home}
                        aria-label={t("nav.home")}
                        // Goes home and writes the signature again, big, with the pen heard.
                        onClick={replayIntro}
                        data-sound="none"
                        className="flex items-center transition-transform duration-200 hover:scale-105"
                    >
                        <Monogram size={44} />
                    </Link>

                    <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 xl:flex">
                        {NAV_ITEMS.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `hover-rule relative py-1 text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 ${
                                        isActive ? "text-signal" : "text-mist hover:text-paper"
                                    }`
                                }
                            >
                                {t(item.labelKey)}
                            </NavLink>
                        ))}
                    </div>

                    <div className="hidden items-center gap-3 xl:flex">
                        <SoundToggle />
                        <ThemeToggle />
                        <LanguageToggle />
                        <CvButton />
                    </div>

                    <div className="flex items-center gap-2 xl:hidden">
                        <SoundToggle />
                        <ThemeToggle />
                        <LanguageToggle />
                        <button
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
                            className="relative flex size-10 items-center justify-center rounded-full border border-line-strong"
                        >
                            <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-1"}`} />
                            <span className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-1"}`} />
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 backdrop-blur-xl xl:hidden"
                        style={{ paddingTop: HEADER_HEIGHT + 32 }}
                    >
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgb(var(--glow-rgb)/var(--glow-bg)),transparent_70%)]" />
                        <motion.ul
                            className="relative m-0 flex list-none flex-col gap-2 p-0"
                            initial="hidden"
                            animate="show"
                            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                        >
                            {NAV_ITEMS.map((item) => (
                                <motion.li key={item.to} variants={{ hidden: { opacity: 0, y: -12 }, show: { opacity: 1, y: 0 } }}>
                                    <NavLink
                                        to={item.to}
                                        className={({ isActive }) =>
                                            `block py-2 font-display text-4xl ${isActive ? "text-signal" : "text-paper"}`
                                        }
                                    >
                                        {t(item.labelKey)}
                                    </NavLink>
                                </motion.li>
                            ))}
                        </motion.ul>
                        <div className="relative mt-auto flex flex-col gap-6 pb-10">
                            <CvButton className="h-11 self-start" />
                            <div className="flex gap-6 text-2xl text-mist">
                                {SOCIAL_LINKS.map((link) => (
                                    <a key={link.key} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className="hover:text-signal">
                                        <SocialIcon name={link.key} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default TopNav;
