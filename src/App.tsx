import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useOutlet, useParams } from "react-router-dom";
import AnalyticsTracker from "./components/AnalyticsTracker";
import IntroSplash from "./components/IntroSplash";
import ScrollToTop from "./components/ScrollToTop";
import SiteFooter from "./components/SiteFooter";
import { SidebarAnchors, SocialAnchorsProvider } from "./components/social-icons/SocialAnchorsProvider";
import SocialIconsLayer from "./components/social-icons/SocialIconsLayer";
import TopNav from "./components/TopNav";
import VisualFlightLayer from "./components/visuals/VisualFlightLayer";
import { HEADER_HEIGHT } from "./config/layout";
import { APP_ROUTES } from "./config/routes";
import { getProject, LEGACY_PROJECT_SLUGS } from "./content/projects";
import { useLang } from "./hooks/useLang";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { installSound, turnPage } from "./utils/sound";
import CompanyPage from "./pages/CompanyPage";
import ContactPage from "./pages/ContactPage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";
import ProjectsPage from "./pages/ProjectsPage";
import ResearchPage from "./pages/ResearchPage";

function AppLayout() {
    const { t } = useLang();
    const { pathname } = useLocation();
    const outlet = useOutlet();
    const reducedMotion = useReducedMotion();
    const distance = reducedMotion ? 0 : 14;
    // Leaving the home takes longer: the particles fall into the centre before the page fades.
    const leavingHome = pathname === APP_ROUTES.home && !reducedMotion;

    // A sheet of paper turns with every page change.
    const previousPath = useRef(pathname);
    useEffect(() => {
        if (previousPath.current === pathname) return;
        previousPath.current = pathname;
        turnPage();
    }, [pathname]);

    return (
        <SocialAnchorsProvider>
            <div className="flex min-h-svh flex-col">
                <a
                    href="#content"
                    className="sr-only z-[60] rounded-[2px] bg-paper px-4 py-2 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
                >
                    {t("nav.skip")}
                </a>
                <TopNav />
                <SidebarAnchors />
                <SocialIconsLayer />
                <VisualFlightLayer />
                <IntroSplash />
                <main id="content" className="relative flex flex-1 flex-col" style={{ paddingTop: HEADER_HEIGHT }}>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={pathname}
                            className="flex flex-1 flex-col"
                            initial={{ opacity: 0, y: distance }}
                            animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                            exit={
                                leavingHome
                                    ? { opacity: 0, transition: { duration: 0.3, delay: 0.45, ease: "easeIn" } }
                                    : { opacity: 0, y: -distance / 2, transition: { duration: 0.15, ease: "easeIn" } }
                            }
                        >
                            {outlet}
                        </motion.div>
                    </AnimatePresence>
                </main>
                <SiteFooter />
            </div>
        </SocialAnchorsProvider>
    );
}

/** /project/documents_reader (old site) → /projects/documents-reader */
function LegacyProjectRedirect() {
    const { slug = "" } = useParams<{ slug: string }>();
    const target = LEGACY_PROJECT_SLUGS[slug] ?? (getProject(slug) ? slug : undefined);
    return <Navigate to={target ? APP_ROUTES.project(target) : APP_ROUTES.projects} replace />;
}

function LegacyCompanyRedirect() {
    const { slug = "" } = useParams<{ slug: string }>();
    return <Navigate to={APP_ROUTES.company(slug === "lecex-brasil" ? "lecex" : slug)} replace />;
}

function App() {
    useEffect(installSound, []);

    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AnalyticsTracker />
            <ScrollToTop />
            <Routes>
                <Route element={<AppLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path={APP_ROUTES.research} element={<ResearchPage />} />
                    <Route path={APP_ROUTES.projects} element={<ProjectsPage />} />
                    <Route path={APP_ROUTES.project()} element={<ProjectPage />} />
                    <Route path={APP_ROUTES.experience} element={<ExperiencePage />} />
                    <Route path={APP_ROUTES.company()} element={<CompanyPage />} />
                    <Route path={APP_ROUTES.contact} element={<ContactPage />} />

                    {/* Routes from earlier versions of the site */}
                    <Route path="/home" element={<Navigate to={APP_ROUTES.home} replace />} />
                    <Route path="/about" element={<Navigate to={APP_ROUTES.home} replace />} />
                    <Route path="/work" element={<Navigate to={APP_ROUTES.projects} replace />} />
                    <Route path="/work/:slug" element={<LegacyProjectRedirect />} />
                    <Route path="/project/:slug" element={<LegacyProjectRedirect />} />
                    <Route path="/experiences" element={<Navigate to={APP_ROUTES.experience} replace />} />
                    <Route path="/experiences/:slug" element={<LegacyCompanyRedirect />} />
                    <Route path="/journey" element={<Navigate to={APP_ROUTES.experience} replace />} />
                    <Route path="/journey/:slug" element={<LegacyCompanyRedirect />} />
                    <Route path="/reach" element={<Navigate to={APP_ROUTES.contact} replace />} />
                    <Route path="/publications" element={<Navigate to={{ pathname: APP_ROUTES.research, hash: "#publications" }} replace />} />

                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
