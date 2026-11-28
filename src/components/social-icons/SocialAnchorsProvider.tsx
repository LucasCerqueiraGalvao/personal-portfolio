import { useCallback, useMemo, useRef, type ReactNode } from "react";
import { SOCIAL_LINKS, type SocialKey } from "../../content/profile";
import { SocialAnchorsContext, useSocialAnchors, type AnchorMap } from "./useSocialAnchors";

export function SocialAnchorsProvider({ children }: { children: ReactNode }) {
    const sidebarAnchorsRef = useRef<AnchorMap>({});
    const contactAnchorsRef = useRef<AnchorMap>({});

    const setSidebarAnchor = useCallback((key: SocialKey, node: HTMLDivElement | null) => {
        sidebarAnchorsRef.current[key] = node;
    }, []);
    const setContactAnchor = useCallback((key: SocialKey, node: HTMLDivElement | null) => {
        contactAnchorsRef.current[key] = node;
    }, []);

    const value = useMemo(
        () => ({ sidebarAnchorsRef, contactAnchorsRef, setSidebarAnchor, setContactAnchor }),
        [setContactAnchor, setSidebarAnchor]
    );

    return <SocialAnchorsContext.Provider value={value}>{children}</SocialAnchorsContext.Provider>;
}

/** Invisible slots on the right edge where the icons rest on every page except Contact. */
export function SidebarAnchors() {
    const { setSidebarAnchor } = useSocialAnchors();

    return (
        <div className="pointer-events-none fixed inset-y-0 right-6 z-30 hidden flex-col justify-center gap-5 xl:flex">
            {SOCIAL_LINKS.map((link) => (
                <div key={link.key} ref={(node) => setSidebarAnchor(link.key, node)} className="size-8" aria-hidden="true" />
            ))}
        </div>
    );
}

/** Slots on the contact page; the icons fly here from the sidebar. */
export function ContactAnchors() {
    const { setContactAnchor } = useSocialAnchors();

    return (
        <div className="hidden gap-6 xl:flex">
            {SOCIAL_LINKS.map((link) => (
                <div key={link.key} ref={(node) => setContactAnchor(link.key, node)} className="size-10" aria-hidden="true" />
            ))}
        </div>
    );
}
