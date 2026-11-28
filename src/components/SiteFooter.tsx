import { profile, SOCIAL_LINKS } from "../content/profile";
import { useLang } from "../hooks/useLang";
import { formatDate } from "../utils/format";
import { Signature } from "./ui/Monogram";

function SiteFooter() {
    const { t, lang } = useLang();

    return (
        <footer className="relative z-10 border-t border-line bg-ink">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-6 md:px-8">
                <Signature size={26} />
                <span className="font-mono text-[11px] text-graphite">
                    © {new Date().getFullYear()} {profile.fullName} ·{" "}
                    {t("footer.version", { version: profile.version, date: formatDate(profile.lastUpdated, lang) })}
                </span>
                <span className="flex gap-5 font-mono text-[11px]">
                    {SOCIAL_LINKS.filter((link) => link.key !== "whatsapp").map((link) => (
                        <a key={link.key} href={link.href} target="_blank" rel="noreferrer" className="link text-graphite hover:text-paper">
                            {link.label}
                        </a>
                    ))}
                </span>
            </div>
        </footer>
    );
}

export default SiteFooter;
