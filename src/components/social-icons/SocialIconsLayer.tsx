import { motion, useAnimationControls } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { APP_ROUTES } from "../../config/routes";
import { SOCIAL_LINKS, type SocialKey } from "../../content/profile";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { SocialIcon } from "./SocialIcon";
import { useSocialAnchors, type AnchorMap } from "./useSocialAnchors";

type Point = { x: number; y: number };
type Controls = ReturnType<typeof useAnimationControls>;
type Mode = "contact" | "sidebar";

const DESKTOP_QUERY = "(min-width: 1280px)";
const OFFSCREEN: Point = { x: -120, y: -120 };

/**
 * Where the anchor sits once layout settles. Offsets ignore CSS transforms, so the page's
 * enter animation (which still moves the anchors while the icons fly) can't shift the target
 * and force a correction when they land.
 */
function anchorCenter(anchor: HTMLDivElement | null | undefined): Point | null {
    if (!anchor) return null;
    let x = anchor.offsetWidth / 2;
    let y = anchor.offsetHeight / 2;
    let fixed = false;
    let node: HTMLElement | null = anchor;

    while (node) {
        x += node.offsetLeft;
        y += node.offsetTop;
        if (getComputedStyle(node).position === "fixed") {
            fixed = true;
            break;
        }
        node = node.offsetParent as HTMLElement | null;
    }

    if (!fixed) {
        x -= window.scrollX;
        y -= window.scrollY;
    }
    return { x: Math.round(x * 2) / 2, y: Math.round(y * 2) / 2 };
}

function useIsDesktop() {
    const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);
    useEffect(() => {
        const media = window.matchMedia(DESKTOP_QUERY);
        const onChange = () => setIsDesktop(media.matches);
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);
    return isDesktop;
}

/**
 * One fixed layer holds the real links. They rest in the sidebar and fly along a curve
 * into the contact page's anchors (and back), one after another.
 */
function SocialIconsLayer() {
    const { pathname } = useLocation();
    const { sidebarAnchorsRef, contactAnchorsRef } = useSocialAnchors();
    const isDesktop = useIsDesktop();
    const reducedMotion = useReducedMotion();
    const mode: Mode = pathname === APP_ROUTES.contact ? "contact" : "sidebar";

    const linkedin = useAnimationControls();
    const github = useAnimationControls();
    const lattes = useAnimationControls();
    const whatsapp = useAnimationControls();
    const email = useAnimationControls();
    const controls: Record<SocialKey, Controls> = { linkedin, github, lattes, whatsapp, email };
    const controlsRef = useRef(controls);
    controlsRef.current = controls;

    const pointsRef = useRef<Record<SocialKey, Point>>({
        linkedin: OFFSCREEN,
        github: OFFSCREEN,
        lattes: OFFSCREEN,
        whatsapp: OFFSCREEN,
        email: OFFSCREEN,
    });
    const initializedRef = useRef(false);

    const anchorsFor = useCallback(
        (target: Mode): AnchorMap => (target === "contact" ? contactAnchorsRef.current : sidebarAnchorsRef.current),
        [contactAnchorsRef, sidebarAnchorsRef]
    );

    const anchorsReady = useCallback(
        (target: Mode) => SOCIAL_LINKS.every((link) => Boolean(anchorsFor(target)[link.key])),
        [anchorsFor]
    );

    const snapTo = useCallback(
        (target: Mode) => {
            SOCIAL_LINKS.forEach(({ key }) => {
                const point = anchorCenter(anchorsFor(target)[key]);
                if (!point) return;
                pointsRef.current[key] = point;
                controlsRef.current[key].set({ x: point.x, y: point.y, scale: 1, opacity: 1 });
            });
        },
        [anchorsFor]
    );

    const flyTo = useCallback(
        (target: Mode) => {
            SOCIAL_LINKS.forEach(({ key }, index) => {
                const start = pointsRef.current[key];
                const end = anchorCenter(anchorsFor(target)[key]);
                if (!end) return;

                const dx = end.x - start.x;
                const dy = end.y - start.y;
                const distance = Math.hypot(dx, dy) || 1;
                const bend = Math.min(160, Math.max(56, distance * 0.28)) * (target === "contact" ? 1 : -1);
                const mid = {
                    x: start.x + dx * 0.56 + (-dy / distance) * bend,
                    y: start.y + dy * 0.56 + (dx / distance) * bend,
                };
                const order = target === "contact" ? index : SOCIAL_LINKS.length - 1 - index;
                const ease = target === "contact" ? "easeIn" : "easeOut";

                pointsRef.current[key] = end;
                void controlsRef.current[key].start({
                    x: [start.x, mid.x, end.x],
                    y: [start.y, mid.y, end.y],
                    scale: [1, 1.12, 1],
                    opacity: 1,
                    transition: { duration: 0.78, times: [0, 0.6, 1], ease: [ease, ease], delay: order * 0.08 },
                });
            });
        },
        [anchorsFor]
    );

    useEffect(() => {
        if (!isDesktop) return;
        let frame = 0;
        let settle = 0;

        const run = (attempt = 0) => {
            if (!anchorsReady(mode)) {
                if (attempt < 30) frame = window.requestAnimationFrame(() => run(attempt + 1));
                return;
            }
            if (!initializedRef.current || reducedMotion) {
                snapTo(mode);
                initializedRef.current = true;
                return;
            }
            flyTo(mode);
            settle = window.setTimeout(() => snapTo(mode), 1200);
        };

        run();
        return () => {
            window.cancelAnimationFrame(frame);
            window.clearTimeout(settle);
        };
    }, [anchorsReady, flyTo, isDesktop, mode, pathname, reducedMotion, snapTo]);

    useEffect(() => {
        if (!isDesktop) return;
        const resync = () => window.requestAnimationFrame(() => anchorsReady(mode) && snapTo(mode));
        window.addEventListener("resize", resync);
        window.addEventListener("scroll", resync, { passive: true });
        return () => {
            window.removeEventListener("resize", resync);
            window.removeEventListener("scroll", resync);
        };
    }, [anchorsReady, isDesktop, mode, snapTo]);

    useEffect(() => {
        if (!isDesktop) initializedRef.current = false;
    }, [isDesktop]);

    if (!isDesktop) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-40">
            {SOCIAL_LINKS.map(({ key, href, label }) => (
                <motion.a
                    key={key}
                    animate={controls[key]}
                    initial={{ x: OFFSCREEN.x, y: OFFSCREEN.y, opacity: 0 }}
                    whileHover={{ scale: 1.15 }}
                    href={href}
                    target={key === "email" ? undefined : "_blank"}
                    rel={key === "email" ? undefined : "noreferrer"}
                    aria-label={label}
                    title={label}
                    className={`pointer-events-auto absolute flex items-center justify-center leading-none text-paper/75 transition-colors duration-200 hover:text-signal ${
                        mode === "contact" ? "size-10 text-[28px]" : "size-8 text-[22px]"
                    }`}
                    style={{ translateX: "-50%", translateY: "-50%" }}
                >
                    <SocialIcon name={key} />
                </motion.a>
            ))}
        </div>
    );
}

export default SocialIconsLayer;
