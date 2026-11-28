/**
 * The site's sounds, synthesised with Web Audio: no files, nothing to download.
 * Deliberately few and sober: dry clicks for presses and switches, and the disc clicking on at the end
 * of the splash. Everything runs through one soft compressor and a faint room echo,
 * and stays silent until the visitor's first click or key (browsers require it) or when switched off.
 */

const STORAGE_KEY = "sound";
const INTERACTIVE = "a, button, summary, [role='button']";

let enabled = readPreference();
let ctx: AudioContext | null = null;
let output: GainNode | null = null;
let room: GainNode | null = null;
let noise: AudioBuffer | null = null;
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
    if (on) void audio()?.resume().catch(() => undefined);
    else void ctx?.suspend().catch(() => undefined);
    listeners.forEach((listener) => listener());
}

/** The running audio graph, or null when sound is off, unsupported or not yet allowed by the browser. */
function audio(): AudioContext | null {
    if (!enabled) return null;
    if (!ctx) {
        const Context = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Context) return null;
        ctx = new Context();
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -24;
        compressor.ratio.value = 4;
        output = ctx.createGain();
        output.gain.value = 0.6;
        output.connect(compressor).connect(ctx.destination);

        // A faint, dark echo so the sounds sit in a room instead of right in the ear.
        room = ctx.createGain();
        room.gain.value = 0.12;
        const delay = ctx.createDelay(1);
        delay.delayTime.value = 0.16;
        const feedback = ctx.createGain();
        feedback.gain.value = 0.32;
        const damp = ctx.createBiquadFilter();
        damp.type = "lowpass";
        damp.frequency.value = 1800;
        room.connect(delay).connect(damp).connect(feedback).connect(delay);
        damp.connect(output);

        noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    return ctx;
}

const playing = () => (ctx?.state === "running" ? ctx : null);

/** Sends a node to the output (and a little of it to the room). */
function connect(node: AudioNode, wet = 1) {
    if (!output || !room || !ctx) return;
    node.connect(output);
    if (wet > 0) {
        const send = ctx.createGain();
        send.gain.value = wet;
        node.connect(send).connect(room);
    }
}

function noiseSource(c: AudioContext) {
    const source = c.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    source.loopStart = Math.random();
    return source;
}

/** A short enveloped tone. */
function tone(c: AudioContext, { at = c.currentTime, freq, to, type = "sine", gain, attack = 0.004, decay, wet = 0.6 }: {
    at?: number; freq: number; to?: number; type?: OscillatorType; gain: number; attack?: number; decay: number; wet?: number;
}) {
    const osc = c.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, at);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, at + attack + decay);
    const amp = c.createGain();
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(gain, at + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
    osc.connect(amp);
    connect(amp, wet);
    osc.start(at);
    osc.stop(at + attack + decay + 0.05);
}

/** A burst of filtered noise: the clicks. */
function hiss(c: AudioContext, { at = c.currentTime, duration, gain, type = "bandpass", freq, to, q = 0.8, wet = 0.4 }: {
    at?: number; duration: number; gain: number; type?: BiquadFilterType; freq: number; to?: number; q?: number; wet?: number;
}) {
    const source = noiseSource(c);
    const filter = c.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(freq, at);
    if (to) filter.frequency.exponentialRampToValueAtTime(to, at + duration);
    const amp = c.createGain();
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(gain, at + duration * 0.4);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    const last = source.connect(filter).connect(amp);
    connect(last, wet);
    source.start(at);
    source.stop(at + duration + 0.05);
    return source;
}

/** A press: a soft, dry click, like a good key or switch. */
export function tap() {
    const c = playing();
    if (!c) return;
    hiss(c, { duration: 0.014, gain: 0.03, freq: 2400, q: 1.4, wet: 0.05 });
    tone(c, { freq: 140, gain: 0.02, attack: 0.002, decay: 0.035, wet: 0 });
}

/** A light switch: two muted clicks, the second lower. */
export function flip() {
    const c = playing();
    if (!c) return;
    hiss(c, { duration: 0.014, gain: 0.03, freq: 2600, q: 1.6, wet: 0.05 });
    hiss(c, { at: c.currentTime + 0.045, duration: 0.018, gain: 0.022, freq: 1500, q: 1.6, wet: 0.05 });
}

/**
 * The splash: when the drawn L is done, the disc clicks on like a tube light, three tiny dry clicks
 * in step with its flicker. If the browser is still waking the audio up (the corner L was just clicked)
 * it waits a moment; if the page may not make sound yet (first load, no click), it stays silent.
 * Returns a stop, for when the splash is skipped.
 */
export function discFlicker(flickerAt: number, flickerSeconds: number): () => void {
    const c = audio();
    if (!c) return () => undefined;
    const nodes: AudioScheduledSourceNode[] = [];
    let cancelled = false;
    const asked = performance.now();

    const begin = () => {
        // Too late to line up with the drawing: better silent than out of step.
        if (cancelled || performance.now() - asked > 400) return;
        const at = c.currentTime + 0.02;
        [0.09, 0.3, 0.6].forEach((t, index) => {
            const time = at + flickerAt + t * (flickerSeconds / 0.6);
            nodes.push(hiss(c, { at: time, duration: 0.01, gain: index === 2 ? 0.022 : 0.014, freq: 3000, q: 1.5, wet: 0.05 }));
        });
    };

    if (c.state === "running") begin();
    else void c.resume().then(begin, () => undefined);

    return () => {
        cancelled = true;
        for (const node of nodes) {
            try {
                node.stop();
            } catch {
                // Already played.
            }
        }
    };
}

let installed = false;

/** Unlocks audio on the first gesture and gives every link and button its press click. */
export function installSound() {
    if (installed) return;
    installed = true;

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
