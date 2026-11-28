import type { ProjectStatus } from "../content/types";

export type LedVariant = "on" | "ring" | "off";

/** Production lights up, research is a ring, everything else is a graphite dot. */
export function statusLed(status: ProjectStatus): LedVariant {
    if (status === "production") return "on";
    if (status === "research") return "ring";
    return "off";
}
