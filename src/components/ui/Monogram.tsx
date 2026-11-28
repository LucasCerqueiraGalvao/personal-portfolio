type MonogramProps = {
    /** Font size of the L in pixels. */
    size?: number;
    className?: string;
};

/**
 * The signature mark: a Great Vibes L and a red disc where the full stop sits.
 * Up close the disc carries a knocked-out G; below 32px the G is dropped,
 * because at that size it would only read as noise.
 */
export function Monogram({ size = 40, className = "" }: MonogramProps) {
    return (
        <span
            aria-hidden="true"
            className={`font-script leading-none text-paper ${className}`}
            style={{ fontSize: size }}
        >
            L
            <DiscG showG={size >= 32} />
        </span>
    );
}

export function DiscG({ showG = true }: { showG?: boolean }) {
    return (
        <svg
            className="inline-block"
            style={{ width: "0.13em", height: "0.13em", marginLeft: "-0.02em" }}
            viewBox="0 0 20 20"
            aria-hidden="true"
        >
            <circle cx="10" cy="10" r="10" fill="#FF0000" />
            {showG && (
                <text
                    x="10"
                    y="14.7"
                    textAnchor="middle"
                    fontFamily="'Newsreader Variable', Georgia, serif"
                    fontWeight="700"
                    fontSize="14"
                    fill="#0A0707"
                >
                    G
                </text>
            )}
        </svg>
    );
}

/** Full-name signature for the footer. */
export function Signature({ size = 34 }: { size?: number }) {
    return (
        <span aria-hidden="true" className="font-script leading-none text-paper" style={{ fontSize: size }}>
            Lucas Galvão
            <DiscG showG={size >= 32} />
        </span>
    );
}
