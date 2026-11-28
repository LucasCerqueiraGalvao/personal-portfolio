import { ButtonLink } from "../components/ui/Buttons";
import { APP_ROUTES } from "../config/routes";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";

function NotFoundPage() {
    const { t } = useLang();
    usePageMeta("404", t("notFound.body"));

    return (
        <div className="bg-[radial-gradient(ellipse_40%_50%_at_50%_0%,rgb(var(--glow-rgb)/var(--glow-bg))_0%,transparent_70%)]">
            <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 px-5 pb-40 pt-24 md:px-8 md:pt-32">
                <span className="eyebrow inline-flex items-center gap-2.5">
                    <span aria-hidden="true" className="size-2 rounded-full border-[1.5px] border-signal" />
                    {t("notFound.eyebrow")}
                </span>
                <h1 className="m-0 font-display text-[48px] font-normal leading-[1.04] tracking-[-0.02em] md:text-[64px]">
                    {t("notFound.title")}
                </h1>
                <p className="m-0 max-w-[480px] text-lg leading-[1.65] text-graphite">{t("notFound.body")}</p>
                <ButtonLink to={APP_ROUTES.home}>{t("notFound.home")}</ButtonLink>
            </div>
        </div>
    );
}

export default NotFoundPage;
