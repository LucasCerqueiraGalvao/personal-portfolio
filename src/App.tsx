import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from "react-router-dom";
import AnalyticsTracker from "./components/AnalyticsTracker";
import ScrollToTop from "./components/ScrollToTop";
import SiteFooter from "./components/SiteFooter";
import TopNav from "./components/TopNav";
import { APP_ROUTES } from "./config/routes";
import { getProject, LEGACY_PROJECT_SLUGS } from "./content/projects";
import { useLang } from "./hooks/useLang";
import ContactPage from "./pages/ContactPage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";
import ProjectsPage from "./pages/ProjectsPage";
import PublicationsPage from "./pages/PublicationsPage";
import ResearchPage from "./pages/ResearchPage";

function AppLayout() {
    const { t } = useLang();
    const { pathname } = useLocation();

    return (
        <div className="flex min-h-svh flex-col">
            <a
                href="#content"
                className="sr-only z-50 rounded-[2px] bg-paper px-4 py-2 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
                {t("nav.skip")}
            </a>
            <TopNav />
            <main id="content" key={pathname} className="flex-1 animate-page-in">
                <Outlet />
            </main>
            <SiteFooter />
        </div>
    );
}

/** /project/documents_reader (old site) → /projects/documents-reader */
function LegacyProjectRedirect() {
    const { slug = "" } = useParams<{ slug: string }>();
    const target = LEGACY_PROJECT_SLUGS[slug] ?? (getProject(slug) ? slug : undefined);
    return <Navigate to={target ? APP_ROUTES.project(target) : APP_ROUTES.projects} replace />;
}

function App() {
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
                    <Route path={APP_ROUTES.publications} element={<PublicationsPage />} />
                    <Route path={APP_ROUTES.contact} element={<ContactPage />} />

                    {/* Routes from earlier versions of the site */}
                    <Route path="/home" element={<Navigate to={APP_ROUTES.home} replace />} />
                    <Route path="/about" element={<Navigate to={APP_ROUTES.home} replace />} />
                    <Route path="/work" element={<Navigate to={APP_ROUTES.projects} replace />} />
                    <Route path="/work/:slug" element={<LegacyProjectRedirect />} />
                    <Route path="/project/:slug" element={<LegacyProjectRedirect />} />
                    <Route path="/experiences" element={<Navigate to={APP_ROUTES.experience} replace />} />
                    <Route path="/experiences/:slug" element={<Navigate to={APP_ROUTES.experience} replace />} />
                    <Route path="/journey" element={<Navigate to={APP_ROUTES.experience} replace />} />
                    <Route path="/journey/:slug" element={<Navigate to={APP_ROUTES.experience} replace />} />
                    <Route path="/reach" element={<Navigate to={APP_ROUTES.contact} replace />} />

                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
