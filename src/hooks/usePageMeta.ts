import { useEffect } from "react";
import { profile } from "../content/profile";

const DEFAULT_TITLE = `${profile.fullName} · Data engineer & researcher`;

/** Sets the tab title per page; the description follows the active language. */
export function usePageMeta(title: string | undefined, description: string) {
    useEffect(() => {
        document.title = title ? `${title} · ${profile.fullName}` : DEFAULT_TITLE;
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }, [title, description]);
}
