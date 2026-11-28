import { useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";

const BASE =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm transition-colors duration-200 ease-out";

const VARIANTS = {
    primary: `${BASE} bg-paper font-medium text-ink hover:opacity-85`,
    secondary: `${BASE} border border-line-bold text-paper hover:border-paper/60 hover:bg-furniture`,
    quiet: "inline-flex min-h-9 items-center rounded-full border border-line-strong px-3.5 font-mono text-xs text-graphite transition-colors duration-200 hover:border-line-bold hover:text-paper",
} as const;

type Variant = keyof typeof VARIANTS;

type ButtonLinkProps = {
    to: string;
    variant?: Variant;
    children: ReactNode;
    className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

/** Internal routes use the router; anything with a protocol or a file opens as a plain link. */
export function ButtonLink({ to, variant = "primary", children, className = "", ...rest }: ButtonLinkProps) {
    const classes = `${VARIANTS[variant]} ${className}`;
    const isExternal = /^(https?:|mailto:)/.test(to);
    const isFile = /\.[a-z0-9]+$/i.test(to);

    if (isExternal || isFile) {
        return (
            <a
                href={to}
                className={classes}
                {...(isExternal && !to.startsWith("mailto:") ? { target: "_blank", rel: "noreferrer" } : {})}
                {...rest}
            >
                {children}
            </a>
        );
    }

    return (
        <Link to={to} className={classes} {...rest}>
            {children}
        </Link>
    );
}

/** Copies a citation; the label flips to "Copied" for a moment. */
export function CopyButton({ text, label, copiedLabel }: { text: string; label: string; copiedLabel: string }) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            setCopied(false);
        }
    }

    return (
        <button type="button" onClick={copy} className={VARIANTS.quiet} aria-live="polite">
            {copied ? copiedLabel : label}
        </button>
    );
}
