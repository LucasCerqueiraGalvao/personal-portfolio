import type { Project } from "../types";

export const exploraPlus: Project = {
    slug: "explora-plus",
    title: { pt: "Explora+, planejador de roteiros turísticos", en: "Explora+ tourist route planner" },
    summary: {
        pt: "Roteiros personalizados a partir de dados geográficos abertos.",
        en: "Personalized routes built from open geographic data.",
    },
    intro: {
        pt: "Pesquisa e projeto dos dois últimos semestres de Ciência da Computação: uma plataforma que monta roteiros turísticos com OpenStreetMap, Nominatim, Overpass e OSRM, e um estudo de viabilidade para encaixar eventos geolocalizados nas rotas.",
        en: "Research and capstone project from the last two semesters of Computer Science: a platform that builds tourist routes with OpenStreetMap, Nominatim, Overpass and OSRM, plus a feasibility study on fitting geolocated events into routes.",
    },
    kind: "academic",
    category: "academic",
    type: { pt: "App geográfico full-stack", en: "Full-stack geo app" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 5", en: "Team of 5" },
    period: { start: "2026" },
    status: "prototype",
    visibility: "private",
    stack: ["Django", "PostGIS", "React Native", "OSRM"],
    problem: {
        pt: "Apps de turismo mostram pontos de interesse soltos; montar um dia que faça sentido, no tempo disponível, fica com o usuário.",
        en: "Tourism apps list points of interest; fitting them into a day that makes sense, in the time available, is left to the user.",
    },
    approach: {
        pt: "Geocodificação e busca de pontos com dados abertos, roteamento com OSRM e personalização pelo perfil do usuário. A continuação avaliou proximidade espacial, horário e relevância para integrar eventos.",
        en: "Geocoding and point search over open data, routing with OSRM and personalization by user profile. The follow-up evaluated spatial proximity, schedule and relevance to integrate events.",
    },
    impact: {
        pt: "A viabilidade técnica foi documentada; os ganhos de experiência com eventos ainda não foram demonstrados experimentalmente.",
        en: "Technical feasibility was documented; experience gains from events have not yet been shown experimentally.",
    },
};
