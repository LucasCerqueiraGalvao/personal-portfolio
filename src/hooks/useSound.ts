import { useCallback, useSyncExternalStore } from "react";
import { flip, isSoundOn, setSound, subscribeSound } from "../utils/sound";

export function useSound() {
    const on = useSyncExternalStore(subscribeSound, isSoundOn, () => true);
    const toggle = useCallback(() => {
        const next = !isSoundOn();
        setSound(next);
        // Turning it on answers with the switch sound, once the audio has woken up.
        if (next) window.setTimeout(flip, 60);
    }, []);
    return { on, toggle };
}
