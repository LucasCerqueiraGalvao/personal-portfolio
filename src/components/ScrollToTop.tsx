import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Top of the page on every route change; a #hash scrolls to its section once the page has entered. */
function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
        if (!hash) return;
        const timer = window.setTimeout(() => {
            document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 450);
        return () => window.clearTimeout(timer);
    }, [pathname, hash]);

    return null;
}

export default ScrollToTop;
