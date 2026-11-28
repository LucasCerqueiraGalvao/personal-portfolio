import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme, type Theme } from "../hooks/useTheme";

type Body = {
    radius: number;
    angle: number;
    speed: number;
    tilt: number;
    size: number;
    red: boolean;
};

const BODY_COUNT = 64;

const PALETTE: Record<Theme, { base: string; fade: string; body: string; red: string; centre: string }> = {
    dark: {
        base: "#0A0707",
        fade: "rgba(10, 7, 7, 0.14)",
        body: "rgba(242, 236, 234, 0.55)",
        red: "rgba(255, 0, 0, 0.6)",
        centre: "rgba(255, 0, 0, 0.9)",
    },
    light: {
        base: "#F7F3F1",
        fade: "rgba(247, 243, 241, 0.16)",
        body: "rgba(26, 18, 18, 0.45)",
        red: "rgba(224, 0, 0, 0.55)",
        centre: "rgba(224, 0, 0, 0.85)",
    },
};

/**
 * Bodies on slow elliptical orbits around an off-centre point, leaving faint trails.
 * The pointer bends the field a little. A nod to physics without a 3D engine.
 */
export function FieldBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reducedMotion = useReducedMotion();
    const { theme } = useTheme();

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

        const bodies: Body[] = Array.from({ length: BODY_COUNT }, (_, index) => ({
            radius: 60 + Math.pow(Math.random(), 0.7) * 520,
            angle: Math.random() * Math.PI * 2,
            speed: (0.0006 + Math.random() * 0.0016) * (index % 7 === 0 ? -1 : 1),
            tilt: 0.38 + Math.random() * 0.3,
            size: Math.random() < 0.12 ? 1.8 : 0.6 + Math.random() * 0.9,
            red: Math.random() < 0.14,
        }));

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

        const draw = (step: number) => {
            // Fade the previous frame instead of clearing it: that leaves the trails.
            context.fillStyle = colors.fade;
            context.fillRect(0, 0, width, height);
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

            for (const body of bodies) {
                body.angle += body.speed * step;
                let x = cx + Math.cos(body.angle) * body.radius * scale;
                let y = cy + Math.sin(body.angle) * body.radius * body.tilt * scale;

                if (pointer.strength > 0.01) {
                    const dx = pointer.x - x;
                    const dy = pointer.y - y;
                    const distance = Math.hypot(dx, dy);
                    if (distance < 220) {
                        const pull = (1 - distance / 220) * 18 * pointer.strength;
                        x += (dx / (distance || 1)) * pull;
                        y += (dy / (distance || 1)) * pull;
                    }
                }

                context.beginPath();
                context.arc(x, y, body.size * (isNarrow() ? 1.5 : 1), 0, Math.PI * 2);
                context.fillStyle = body.red ? colors.red : colors.body;
                context.fill();
            }

            context.beginPath();
            context.arc(cx, cy, 2.4, 0, Math.PI * 2);
            context.fillStyle = colors.centre;
            context.fill();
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
