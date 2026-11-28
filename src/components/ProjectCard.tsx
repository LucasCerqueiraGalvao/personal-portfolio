import { motion } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { FLAGSHIP_RESEARCH_SLUG, projectHref } from "../content/projects";
import type { Project } from "../content/types";
import { useLang } from "../hooks/useLang";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { periodYear } from "../utils/format";
import { riseIn } from "../utils/motion";
import { trackSpotlight } from "../utils/spotlight";
import { statusLed } from "../utils/status";
import { Led } from "./ui/Status";
import { launchFlight } from "../utils/visualFlight";
import { ProjectVisual } from "./visuals/ProjectVisual";

/** Illustration first, one line of text, three tags. */
export function ProjectCard({ project, compact = false, index }: { project: Project; compact?: boolean; index?: number }) {
    const { t, l } = useLang();
    const reducedMotion = useReducedMotion();
    const visualRef = useRef<HTMLDivElement>(null);
    const label = project.visibility === "public" && project.status === "done" ? t("status.public") : t(`status.${project.status}`);

    // A plain click carries the illustration over to the project page; new-tab clicks just open the link.
    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (reducedMotion || project.slug === FLAGSHIP_RESEARCH_SLUG || !visualRef.current) return;
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        launchFlight(project.slug, project.visual, visualRef.current);
    };

    return (
        <motion.article
            layout
            className="h-full"
            // Inside a filterable grid each card animates itself, so it can also leave.
            {...(index === undefined
                ? { variants: riseIn }
                : {
                      initial: { opacity: 0, y: 24 },
                      animate: { opacity: 1, y: 0, transition: { duration: 0.45, delay: Math.min(index, 8) * 0.04 } },
                      exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
                  })}
        >
            <Link
                to={projectHref(project)}
                onClick={onClick}
                onPointerMove={trackSpotlight}
                className="spotlight group flex h-full flex-col overflow-hidden rounded-[6px] border border-line bg-furniture transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_18px_50px_-20px_rgb(255_0_0/var(--glow-shadow))]"
            >
                <div ref={visualRef} className="relative overflow-hidden border-b border-line">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                        <ProjectVisual visual={project.visual} />
                    </div>
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-mist backdrop-blur">
                        <Led variant={statusLed(project.status)} className="size-1.5" />
                        {label}
                    </span>
                    <span className="absolute right-3 top-3 translate-y-1 rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        {t("projects.open")} →
                    </span>
                </div>
                <div className={`flex flex-1 flex-col gap-2 ${compact ? "p-4" : "p-5"}`}>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-graphite">
                        {l(project.org)} · {periodYear(project.period)}
                    </span>
                    <h3 className={`m-0 font-display font-normal leading-tight text-paper ${compact ? "text-lg" : "text-[22px]"}`}>
                        {l(project.title)}
                    </h3>
                    <p className="m-0 line-clamp-2 text-sm leading-normal text-graphite">{l(project.summary)}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                        {project.stack.slice(0, 3).map((tech) => (
                            <span key={tech} className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[10px] text-mist">
                                {tech}
                            </span>
                        ))}
                        {project.stack.length > 3 && (
                            <span className="px-1 py-0.5 font-mono text-[10px] text-graphite">+{project.stack.length - 3}</span>
                        )}
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
