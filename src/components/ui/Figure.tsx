import type { ReactNode } from "react";

/** Numbered figure with a mono "Fig. n" lead-in, as in a paper. */
export function Figure({
    number,
    caption,
    children,
    className = "",
}: {
    number: number | string;
    caption: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    return (
        <figure className={`m-0 flex min-w-0 flex-col gap-3.5 ${className}`}>
            {children}
            <figcaption className="text-[13px] leading-[1.55] text-graphite">
                <span className="mr-1.5 font-mono text-paper">Fig. {number}</span>
                {caption}
            </figcaption>
        </figure>
    );
}

export function SectionLabel({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
    return (
        <h2 id={id} className={`eyebrow m-0 font-normal ${className}`}>
            {children}
        </h2>
    );
}
