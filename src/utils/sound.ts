import { withBasePath } from "./withBasePath";

/**
 * The site's sounds: a handful of short CC0 recordings (public/sounds, sources in CREDITS.md),
 * played through Web Audio at low volume: pencil on paper while the L is written, the lamp as the disc
 * comes on, a book page turning between pages, a light switch for the theme and a soft click on presses. Muting and unmuting answer with
 * two short tones (falling, rising), the one sound made here rather than recorded.
 * Silent until the visitor's first click or key (browsers require it) or when switched off.
 */

const STORAGE_KEY = "sound";
const INTERACTIVE = "a, button, summary, [role='button']";
const SAMPLES = ["pen", "lamp", "switch-on", "switch-off", "page", "click"] as const;
type Sample = (typeof SAMPLES)[number];

let enabled = readPreference();
let ctx: AudioContext | null = null;
let output: GainNode | null = null;
const files = new Map<Sample, Promise<ArrayBuffer | null>>();
const buffers = new Map<Sample, Promise<AudioBuffer | null>>();
const listeners = new Set<() => void>();

function readPreference(): boolean {
    try {
        return localStorage.getItem(STORAGE_KEY) !== "off";
    } catch {
        return true;
    }
}

export function subscribeSound(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export const isSoundOn = () => enabled;

export function setSound(on: boolean) {
    enabled = on;
    try {
        localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
    } catch {
        // The choice just won't survive a reload.
    }
    listeners.forEach((listener) => listener());
    if (on) {
        const c = audio();
        void c?.resume().then(() => cue(c, true), () => undefined);
    } else if (ctx?.state === "running") {
        // Let the mute tones finish before the audio sleeps.
        const c = ctx;
        cue(c, false);
        window.setTimeout(() => {
            if (!enabled) void c.suspend().catch(() => undefined);
        }, 400);
    }
}

/** Two soft tones a fifth apart, rising to unmute and falling to mute. */
function cue(c: AudioContext, up: boolean) {
    if (!output) return;
    const notes = up ? [740, 1109] : [1109, 740];
    const soften = c.createBiquadFilter();
    soften.type = "lowpass";
    soften.frequency.value = 2600;
    soften.connect(output);
    notes.forEach((freq, index) => {
        const at = c.currentTime + 0.01 + index * 0.075;
        const osc = c.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = freq;
        const gain = c.createGain();
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.09, at + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
        osc.connect(gain).connect(soften);
        osc.start(at);
        osc.stop(at + 0.2);
    });
}

/** The files are tiny (about 35 KB together), so they are fetched up front; decoding waits for the audio. */
function fetchFiles() {
    for (const name of SAMPLES) {
        if (files.has(name)) continue;
        files.set(
            name,
            fetch(withBasePath(`/sounds/${name}.mp3`))
                .then((response) => (response.ok ? response.arrayBuffer() : null))
                .catch(() => null)
        );
    }
}

function buffer(c: AudioContext, name: Sample): Promise<AudioBuffer | null> {
    let decoded = buffers.get(name);
    if (!decoded) {
        fetchFiles();
        decoded = files.get(name)!.then((data) => (data ? c.decodeAudioData(data.slice(0)) : null)).catch(() => null);
        buffers.set(name, decoded);
    }
    return decoded;
}

/** The audio graph, or null when sound is off or unsupported. */
function audio(): AudioContext | null {
    if (!enabled) return null;
    if (!ctx) {
        const Context = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Context) return null;
        const c = new Context();
        const compressor = c.createDynamicsCompressor();
        compressor.threshold.value = -20;
        compressor.ratio.value = 3;
        output = c.createGain();
        output.gain.value = 0.8;
        output.connect(compressor).connect(c.destination);
        ctx = c;
        SAMPLES.forEach((name) => void buffer(c, name));
    }
    if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    return ctx;
}

type Playing = { source: AudioBufferSourceNode; gain: GainNode; at: number };

/** Plays a sample now (or `delay` seconds from now) at a given volume; null if it cannot be heard yet. */
async function play(
    name: Sample,
    { volume, delay = 0, rate = 1, offset = 0 }: { volume: number; delay?: number; rate?: number; offset?: number }
): Promise<Playing | null> {
    const c = ctx?.state === "running" ? ctx : null;
    if (!c || !output) return null;
    const data = await buffer(c, name);
    if (!data) return null;
    const source = c.createBufferSource();
    source.buffer = data;
    source.playbackRate.value = rate;
    const gain = c.createGain();
    gain.gain.value = volume;
    source.connect(gain).connect(output);
    const at = c.currentTime + Math.max(0, delay);
    source.start(at, offset);
    return { source, gain, at };
}

let switchOn = true;

/** A press: a soft click. */
export function tap() {
    void play("click", { volume: 0.18 });
}

/** The theme switch and the sound switch: a real light switch, on and off in turn. */
export function flip() {
    void play(switchOn ? "switch-on" : "switch-off", { volume: 0.45 });
    switchOn = !switchOn;
}

/** Between pages: a short book page turning, its pitch nudged a little each time so it never sounds looped. */
export function turnPage() {
    void play("page", { volume: 0.32, rate: 0.95 + Math.random() * 0.1 });
}

/**
 * The splash: pencil on paper while the L is written, then the lamp
 * as the disc flickers on. If the browser is still waking the audio up (the corner L was just clicked)
 * it waits a moment; if the page may not make sound yet (first load, no click), it stays silent.
 * Returns a stop, for when the splash is skipped.
 */
export function writeSignature(seconds: number, flickerAt: number): () => void {
    const c = audio();
    if (!c) return () => undefined;
    const sounds: Playing[] = [];
    let cancelled = false;
    const asked = performance.now();
    const elapsed = () => (performance.now() - asked) / 1000;

    const begin = async () => {
        await Promise.all([buffer(c, "pen"), buffer(c, "lamp")]);
        // Too late to line up with the drawing: better silent than out of step.
        if (cancelled || elapsed() > 0.6) return;
        // The take is as long as the drawing; if it starts a little late, skip ahead to stay in step.
        const pen = await play("pen", { volume: 0.6, offset: Math.min(elapsed(), seconds) });
        if (pen) sounds.push(pen);
        const lamp = await play("lamp", { volume: 0.35, delay: flickerAt - elapsed() });
        if (lamp) sounds.push(lamp);
    };

    if (c.state === "running") void begin();
    else void c.resume().then(begin, () => undefined);

    return () => {
        cancelled = true;
        for (const { source, gain } of sounds) {
            gain.gain.cancelScheduledValues(c.currentTime);
            gain.gain.setTargetAtTime(0, c.currentTime, 0.03);
            try {
                source.stop(c.currentTime + 0.15);
            } catch {
                // Already finished.
            }
        }
    };
}

let installed = false;

/** Fetches the files, unlocks audio on the first gesture and gives links and buttons their click. */
export function installSound() {
    if (installed) return;
    installed = true;
    fetchFiles();

    const unlock = () => audio();
    window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    window.addEventListener("keydown", unlock, { capture: true });
    window.addEventListener("touchend", unlock, { capture: true, passive: true });

    document.addEventListener(
        "pointerdown",
        (event) => {
            const target = (event.target as Element | null)?.closest<HTMLElement>(INTERACTIVE);
            if (!target || target.dataset.sound === "none") return;
            if (target.dataset.sound === "switch") flip();
            else tap();
        },
        { capture: true }
    );
}
