export const APP_ROUTES = {
    home: "/",
    research: "/research",
    projects: "/projects",
    project: (slug = ":slug") => `/projects/${slug}`,
    experience: "/experience",
    publications: "/publications",
    contact: "/contact",
} as const;

export const NAV_ITEMS = [
    { to: APP_ROUTES.research, labelKey: "nav.research" },
    { to: APP_ROUTES.projects, labelKey: "nav.projects" },
    { to: APP_ROUTES.publications, labelKey: "nav.publications" },
    { to: APP_ROUTES.experience, labelKey: "nav.experience" },
    { to: APP_ROUTES.contact, labelKey: "nav.contact" },
] as const;
