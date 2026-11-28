import { createContext, useContext, type MutableRefObject } from "react";
import type { SocialKey } from "../../content/profile";

export type AnchorMap = Partial<Record<SocialKey, HTMLDivElement | null>>;

export type SocialAnchorsValue = {
    sidebarAnchorsRef: MutableRefObject<AnchorMap>;
    contactAnchorsRef: MutableRefObject<AnchorMap>;
    setSidebarAnchor: (key: SocialKey, node: HTMLDivElement | null) => void;
    setContactAnchor: (key: SocialKey, node: HTMLDivElement | null) => void;
};

export const SocialAnchorsContext = createContext<SocialAnchorsValue | null>(null);

export function useSocialAnchors(): SocialAnchorsValue {
    const value = useContext(SocialAnchorsContext);
    if (!value) throw new Error("useSocialAnchors must be used inside SocialAnchorsProvider");
    return value;
}
