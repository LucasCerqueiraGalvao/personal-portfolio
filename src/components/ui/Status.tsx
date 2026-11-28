import type { ProjectStatus, ProjectVisibility } from "../../content/types";
import { useLang } from "../../hooks/useLang";
import { statusLed, type LedVariant } from "../../utils/status";

export function Led({ variant, className = "" }: { variant: LedVariant; className?: string }) {
    return <span aria-hidden="true" className={`led led-${variant} ${className}`} />;
}

/** Status label for index rows and cards: production lights up, research is a ring. */
export function StatusLabel({ status, visibility }: { status: ProjectStatus; visibility?: ProjectVisibility }) {
    const { t } = useLang();
    const label =
        status === "done" && visibility === "public" ? t("status.public") : t(`status.${status}`);

    return (
        <span className="inline-flex items-center gap-[7px] font-mono text-[11px] uppercase tracking-[0.04em] text-mist">
            <Led variant={statusLed(status)} />
            {label}
        </span>
    );
}

export function Badge({ variant, children }: { variant: LedVariant; children: React.ReactNode }) {
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-[2px] border border-line-strong px-2.5 py-1.5 font-mono text-xs uppercase ${
                variant === "off" ? "text-graphite" : "text-paper"
            }`}
        >
            <Led variant={variant} />
            {children}
        </span>
    );
}
