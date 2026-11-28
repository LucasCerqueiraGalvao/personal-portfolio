import { useCallback, useSyncExternalStore } from "react";
import { isSoundOn, setSound, subscribeSound } from "../utils/sound";

export function useSound() {
    const on = useSyncExternalStore(subscribeSound, isSoundOn, () => true);
    // Unmuting and muting answer with their own tones (see setSound).
    const toggle = useCallback(() => setSound(!isSoundOn()), []);
    return { on, toggle };
}
