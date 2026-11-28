import { profile } from "../content/profile";
import { useLang } from "../hooks/useLang";
import { formatDate } from "../utils/format";
import { Signature } from "./ui/Monogram";

function SiteFooter() {
    const { t, lang } = useLang();
    const links = [
        { label: "GitHub", href: profile.social.github },
        { label: "LinkedIn", href: profile.social.linkedin },
        ...(profile.social.lattes ? [{ label: "Lattes", href: profile.social.lattes }] : []),
    ];

    return (
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 md:px-8">
                <Signature size={34} />
                <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 font-mono text-xs text-graphite">
                    <span>
                        © {new Date().getFullYear()} {profile.legalName} ·{" "}
                        {t("footer.version", {
                            version: profile.version,
                            date: formatDate(profile.lastUpdated, lang),
                        })}
                    </span>
                    <span className="flex gap-5">
                        {links.map((link) => (
                            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="link text-graphite hover:text-paper">
                                {link.label}
                            </a>
                        ))}
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default SiteFooter;
