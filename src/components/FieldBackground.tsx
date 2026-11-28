import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme, type Theme } from "../hooks/useTheme";

type Body = {
    radius: number;
    angle: number;
    speed: number;
    tilt: number;
    /** Each orbit leans a little off the shared plane, so the disc reads as 3D while it precesses. */
    lean: number;
    /** Phase of the slow in-and-out breathing of the orbit. */
    breath: number;
    size: number;
    red: boolean;
    /** Recent positions as x, y pairs, oldest first: the trail is drawn from these. */
    trail: number[];
};

/** A click or tap sends a ripple through the field. */
type Wave = { x: number; y: number; age: number };

/** Now and then a body falls in from outside, swings around the centre and leaves. */
type Comet = { x: number; y: number; vx: number; vy: number; age: number; seen: boolean };

const BODY_COUNT = { wide: 110, narrow: 72 };
const WAVE_SPEED = 7;
const WAVE_LIFE = 70;
/** Positions kept per body, and the trail's bands from the head back: [from, to, opacity]. */
const TRAIL_POINTS = 12;
const TRAIL_BANDS: [number, number, number][] = [
    [0, 3, 0.45],
    [3, 7, 0.2],
    [7, 11, 0.07],
];

type Palette = { base: string; body: string; red: string; centre: string; tint: (alpha: number) => string };

const PALETTE: Record<Theme, Palette> = {
    dark: {
        base: "#0A0707",
        body: "rgba(242, 236, 234, 0.55)",
        red: "rgba(255, 0, 0, 0.6)",
        centre: "rgba(255, 0, 0, 0.9)",
        tint: (alpha) => `rgba(255, 0, 0, ${alpha.toFixed(3)})`,
    },
    light: {
        base: "#F7F3F1",
        body: "rgba(26, 18, 18, 0.45)",
        red: "rgba(224, 0, 0, 0.55)",
        centre: "rgba(224, 0, 0, 0.85)",
        tint: (alpha) => `rgba(224, 0, 0, ${alpha.toFixed(3)})`,
    },
};

/**
 * Bodies on Keplerian orbits around an off-centre point, with short trails that fade out; the disc slowly precesses.
 * The pointer bends the field into a small vortex, a click sends a ripple through it, and now and then
 * a comet falls in, slingshots round the centre and leaves. A nod to physics without a 3D engine.
 */
export function FieldBackground({ leaving = false }: { leaving?: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const leavingRef = useRef(leaving);
    const reducedMotion = useReducedMotion();
    const { theme } = useTheme();

    useEffect(() => {
        leavingRef.current = leaving;
    }, [leaving]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!canvas || !context) return;

        const colors = PALETTE[theme];
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        let width = 0;
        let height = 0;
        let frame = 0;
        // The pull eases in and out, so a tap never teleports the bodies.
        const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false, strength: 0 };

        const count = window.innerWidth < 768 ? BODY_COUNT.narrow : BODY_COUNT.wide;
        const bodies: Body[] = Array.from({ length: count }, (_, index) => {
            const radius = 50 + Math.pow(Math.random(), 0.7) * 540;
            return {
                radius,
                angle: Math.random() * Math.PI * 2,
                // Kepler: the inner bodies whip around, the outer ones drift.
                speed: Math.max(0.0005, 0.0022 * Math.pow(radius / 200, -1.5)) * (0.85 + Math.random() * 0.3) * (index % 9 === 0 ? -1 : 1),
                tilt: 0.34 + Math.random() * 0.32,
                lean: (Math.random() - 0.5) * 0.5,
                breath: Math.random() * Math.PI * 2,
                size: Math.random() < 0.12 ? 1.8 : 0.6 + Math.random() * 0.9,
                red: Math.random() < 0.14,
                trail: [],
            };
        });
        const waves: Wave[] = [];
        let comet: Comet | null = null;
        let nextComet = 240 + Math.random() * 300;
        let time = 0;
        // 0 → 1 while the home is leaving: the field collapses into its centre.
        let collapse = 0;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const nextWidth = Math.round(rect.width * dpr);
            const nextHeight = Math.round(rect.height * dpr);
            width = rect.width;
            height = rect.height;
            // Mobile browsers fire resize when the address bar moves; keep the bitmap if the size held.
            if (nextWidth === canvas.width && nextHeight === canvas.height) {
                context.setTransform(dpr, 0, 0, dpr, 0, 0);
                return;
            }

            // Resizing a canvas wipes it, so keep the current frame and paint it back (no flash).
            const snapshot = document.createElement("canvas");
            snapshot.width = canvas.width;
            snapshot.height = canvas.height;
            snapshot.getContext("2d")?.drawImage(canvas, 0, 0);

            canvas.width = nextWidth;
            canvas.height = nextHeight;
            context.setTransform(1, 0, 0, 1, 0, 0);
            context.fillStyle = colors.base;
            context.fillRect(0, 0, nextWidth, nextHeight);
            if (snapshot.width > 0 && snapshot.height > 0) context.drawImage(snapshot, 0, 0);
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        // Phones: the orbits sit lower and fill the width, under the buttons, instead of off to the right.
        const isNarrow = () => width < 768;
        const centre = () =>
            isNarrow() ? { x: width * 0.55, y: height * 0.68 } : { x: width * (width > 900 ? 0.72 : 0.6), y: height * 0.42 };

        const launchComet = (cx: number, cy: number) => {
            // Enter from a random edge, aimed a little off the centre so gravity bends it into a flyby.
            const side = Math.random() * Math.PI * 2;
            const reach = Math.hypot(width, height) * 0.6;
            const x = cx + Math.cos(side) * reach;
            const y = cy + Math.sin(side) * reach * 0.6;
            const aim = Math.atan2(cy - y, cx - x) + (Math.random() < 0.5 ? -1 : 1) * (0.18 + Math.random() * 0.12);
            const speed = 3.2 + Math.random() * 1.2;
            comet = { x, y, vx: Math.cos(aim) * speed, vy: Math.sin(aim) * speed, age: 0, seen: false };
        };

        const drawComet = (cx: number, cy: number, scale: number, step: number) => {
            nextComet -= step;
            if (!comet && nextComet <= 0) launchComet(cx, cy);
            if (!comet) return;

            // Inverse-square pull towards the centre, softened so a close pass never explodes.
            const dx = cx - comet.x;
            const dy = cy - comet.y;
            const r2 = dx * dx + dy * dy + 900;
            const g = (4000 * scale * step) / (r2 * Math.sqrt(r2));
            comet.vx += dx * g;
            comet.vy += dy * g;
            comet.x += comet.vx * step;
            comet.y += comet.vy * step;
            comet.age += step;

            const tailX = comet.x - comet.vx * 14;
            const tailY = comet.y - comet.vy * 14;
            const tail = context.createLinearGradient(comet.x, comet.y, tailX, tailY);
            tail.addColorStop(0, colors.tint(0.7));
            tail.addColorStop(1, colors.tint(0));
            context.beginPath();
            context.moveTo(comet.x, comet.y);
            context.lineTo(tailX, tailY);
            context.strokeStyle = tail;
            context.lineWidth = 1.4;
            context.stroke();
            context.beginPath();
            context.arc(comet.x, comet.y, 1.9, 0, Math.PI * 2);
            context.fillStyle = colors.centre;
            context.fill();

            // It may start well off screen; it only counts as gone once it has crossed the view.
            const margin = 80;
            const gone = comet.x < -margin || comet.y < -margin || comet.x > width + margin || comet.y > height + margin;
            if (!gone) comet.seen = true;
            if ((gone && comet.seen) || comet.age > 1400) {
                comet = null;
                nextComet = 420 + Math.random() * 480;
            }
        };

        const draw = (step: number) => {
            // A clean frame every time, with the trails drawn from each body's recent positions.
            // (Fading the last frame instead leaves faint marks that never quite go: 8-bit colour stalls
            // a few shades short of the background, and after a while the field looks scratched.)
            context.fillStyle = colors.base;
            context.fillRect(0, 0, width, height);
            time += step;
            const { x: cx, y: cy } = centre();
            const scale = isNarrow() ? width / 620 : Math.min(1, Math.max(width, height) / 1200);
            const ease = 1 - Math.pow(0.9, step);
            pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * ease;
            if (pointer.x === -9999) {
                pointer.x = pointer.targetX;
                pointer.y = pointer.targetY;
            } else {
                pointer.x += (pointer.targetX - pointer.x) * ease * 1.5;
                pointer.y += (pointer.targetY - pointer.y) * ease * 1.5;
            }

            for (const wave of waves) wave.age += step;
            while (waves.length && waves[0].age > WAVE_LIFE) waves.shift();

            // The whole disc precesses, about one turn every four minutes.
            const precession = time * 0.0004;
            if (leavingRef.current) collapse = Math.min(1, collapse + step / 38);
            // Ease-in fall: slow at first, then everything spirals in fast (angular momentum spins it up).
            const fall = collapse * collapse * collapse;
            // They fade as they fall, so the centre never piles up into a bright dot.
            const presence = 1 - fall * 0.9;
            context.globalAlpha = presence;
            context.lineCap = "round";
            context.lineJoin = "round";

            for (const body of bodies) {
                body.angle += body.speed * step * (1 + fall * 14);
                const radius = body.radius * (1 + Math.sin(time * 0.004 + body.breath) * 0.04) * scale * (1 - fall * 0.96);
                const ex = Math.cos(body.angle) * radius;
                const ey = Math.sin(body.angle) * radius * body.tilt;
                const turn = precession + body.lean;
                let x = cx + ex * Math.cos(turn) - ey * Math.sin(turn);
                let y = cy + ex * Math.sin(turn) + ey * Math.cos(turn);

                if (pointer.strength > 0.01) {
                    const dx = pointer.x - x;
                    const dy = pointer.y - y;
                    const distance = Math.hypot(dx, dy) || 1;
                    if (distance < 240) {
                        // Pulled in and swept sideways, like matter round a small well.
                        const pull = (1 - distance / 240) * 30 * pointer.strength;
                        x += ((dx - dy * 0.6) / distance) * pull;
                        y += ((dy + dx * 0.6) / distance) * pull;
                    }
                }

                for (const wave of waves) {
                    const dx = x - wave.x;
                    const dy = y - wave.y;
                    const distance = Math.hypot(dx, dy) || 1;
                    const front = Math.abs(distance - wave.age * WAVE_SPEED);
                    if (front < 50) {
                        const push = (1 - front / 50) * 26 * (1 - wave.age / WAVE_LIFE);
                        x += (dx / distance) * push;
                        y += (dy / distance) * push;
                    }
                }

                const trail = body.trail;
                trail.push(x, y);
                if (trail.length > TRAIL_POINTS * 2) trail.splice(0, 2);
                const dot = body.size * (isNarrow() ? 1.5 : 1);
                const color = body.red ? colors.red : colors.body;
                const head = trail.length / 2 - 1;
                context.strokeStyle = color;
                context.lineWidth = dot * 1.6;
                for (const [from, to, opacity] of TRAIL_BANDS) {
                    const start = head - from;
                    const end = Math.max(0, head - to);
                    if (start <= end) break;
                    context.globalAlpha = presence * opacity;
                    context.beginPath();
                    context.moveTo(trail[start * 2], trail[start * 2 + 1]);
                    for (let i = start - 1; i >= end; i -= 1) context.lineTo(trail[i * 2], trail[i * 2 + 1]);
                    context.stroke();
                }
                context.globalAlpha = presence;

                context.beginPath();
                context.arc(x, y, dot, 0, Math.PI * 2);
                context.fillStyle = color;
                context.fill();
            }

            for (const wave of waves) {
                const life = 1 - wave.age / WAVE_LIFE;
                context.beginPath();
                context.arc(wave.x, wave.y, wave.age * WAVE_SPEED, 0, Math.PI * 2);
                context.strokeStyle = colors.tint(0.35 * life * life);
                context.lineWidth = 1;
                context.stroke();
            }

            drawComet(cx, cy, scale, step);
            context.globalAlpha = 1;
        };

        let last = performance.now();
        const loop = (now: number) => {
            const step = Math.min(3, (now - last) / 16.67);
            last = now;
            draw(step);
            frame = window.requestAnimationFrame(loop);
        };

        const onPointer = (event: PointerEvent) => {
            // A finger only bends the field while it is on the screen.
            if (event.pointerType !== "mouse" && event.type === "pointermove" && event.buttons === 0) return;
            const rect = canvas.getBoundingClientRect();
            pointer.targetX = event.clientX - rect.left;
            pointer.targetY = event.clientY - rect.top;
            pointer.active = true;
            const inside = pointer.targetX >= 0 && pointer.targetY >= 0 && pointer.targetX <= rect.width && pointer.targetY <= rect.height;
            if (event.type === "pointerdown" && inside && !reducedMotion) {
                waves.push({ x: pointer.targetX, y: pointer.targetY, age: 0 });
                if (waves.length > 4) waves.shift();
            }
        };
        const onLeave = (event: Event) => {
            if (event instanceof PointerEvent && event.type === "pointerup" && event.pointerType === "mouse") return;
            pointer.active = false;
        };
        const onVisibility = () => {
            window.cancelAnimationFrame(frame);
            if (!document.hidden && !reducedMotion) {
                last = performance.now();
                frame = window.requestAnimationFrame(loop);
            }
        };

        resize();
        if (reducedMotion) {
            for (let i = 0; i < 40; i += 1) draw(1);
        } else {
            frame = window.requestAnimationFrame(loop);
        }

        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("pointerdown", onPointer, { passive: true });
        window.addEventListener("pointerup", onLeave, { passive: true });
        window.addEventListener("pointercancel", onLeave, { passive: true });
        document.addEventListener("pointerleave", onLeave);
        document.addEventListener("visibilitychange", onVisibility);

        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", onPointer);
            window.removeEventListener("pointerdown", onPointer);
            window.removeEventListener("pointerup", onLeave);
            window.removeEventListener("pointercancel", onLeave);
            document.removeEventListener("pointerleave", onLeave);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, [reducedMotion, theme]);

    return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
