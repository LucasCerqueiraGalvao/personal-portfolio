import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { APP_ROUTES, NAV_ITEMS } from "../config/routes";
import { getCvDownloadName, getCvPath, profile } from "../content/profile";
import { useLang } from "../hooks/useLang";
import { Monogram } from "./ui/Monogram";

function LanguageToggle() {
    const { t, lang, toggle } = useLang();

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={t("nav.switchLanguage")}
            className="min-h-9 rounded-[2px] border border-line-strong px-2.5 font-mono text-xs text-graphite transition-colors duration-200 hover:border-line-bold"
        >
            <span className={lang === "en" ? "text-paper" : ""}>EN</span>
            {" · "}
            <span className={lang === "pt" ? "text-paper" : ""}>PT</span>
        </button>
    );
}

function CvLink() {
    const { t, lang } = useLang();

    return (
        <a
            href={getCvPath(lang)}
            download={getCvDownloadName(lang)}
            className="inline-flex min-h-9 items-center rounded-[2px] border border-line-bold px-3.5 text-[13px] text-paper transition-colors duration-200 hover:bg-furniture"
        >
            {t("nav.cv")} ↓
        </a>
    );
}

function NavItem({ to, label, onNavigate }: { to: string; label: string; onNavigate?: () => void }) {
    return (
        <NavLink
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
                `inline-flex items-center gap-[7px] transition-colors duration-200 ${
                    isActive ? "text-paper" : "text-graphite hover:text-paper"
                }`
            }
        >
            {({ isActive }) => (
                <>
                    {isActive && (
                        <span
                            aria-hidden="true"
                            className="size-[5px] rounded-full bg-signal shadow-[0_0_6px_rgb(255_0_0/0.9)]"
                        />
                    )}
                    {label}
                </>
            )}
        </NavLink>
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
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    return (
        <header className="relative z-20 border-b border-line bg-ink">
            <nav
                aria-label={t("nav.main")}
                className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-4 md:px-8 md:py-5"
            >
                <Link to={APP_ROUTES.home} className="flex items-center gap-3 text-paper">
                    <Monogram size={40} />
                    <span className="font-display text-lg md:text-xl">{profile.fullName}</span>
                </Link>

                <div className="hidden items-center gap-7 text-sm lg:flex">
                    {NAV_ITEMS.map((item) => (
                        <NavItem key={item.to} to={item.to} label={t(item.labelKey)} />
                    ))}
                </div>

                <div className="hidden items-center gap-2.5 lg:flex">
                    <LanguageToggle />
                    <CvLink />
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
                    className="flex size-11 items-center justify-center rounded-[2px] border border-line-strong lg:hidden"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2ECEA" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                        {menuOpen ? (
                            <>
                                <path d="M6 6l12 12" />
                                <path d="M18 6L6 18" />
                            </>
                        ) : (
                            <>
                                <path d="M4 8h16" />
                                <path d="M4 16h16" />
                            </>
                        )}
                    </svg>
                </button>
            </nav>

            {menuOpen && (
                <div id="mobile-menu" className="animate-page-in border-t border-line bg-ink px-5 pb-8 pt-4 lg:hidden">
                    <div className="flex flex-col font-display text-2xl">
                        {NAV_ITEMS.map((item) => (
                            <div key={item.to} className="border-b border-line py-3.5">
                                <NavItem to={item.to} label={t(item.labelKey)} onNavigate={() => setMenuOpen(false)} />
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-2.5 pt-6">
                        <LanguageToggle />
                        <CvLink />
                    </div>
                </div>
            )}
        </header>
    );
}

export default TopNav;
