import { useSyncExternalStore } from "react";
import { getFlight, subscribeFlight } from "../utils/visualFlight";

/** The project illustration currently flying from a card to its page, if any. */
export function useFlight() {
    return useSyncExternalStore(subscribeFlight, getFlight, () => null);
}
