import { useSyncExternalStore } from "react";
import { getIntro, subscribeIntro } from "../utils/intro";

/** True while the first-visit splash covers the page. */
export function useIntro() {
    return useSyncExternalStore(subscribeIntro, getIntro, () => false);
}
