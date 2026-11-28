import type { Project } from "../types";

export const exploraPlus: Project = {
    slug: "explora-plus",
    title: "Explora+",
    summary: {
        pt: "Roteiros turísticos personalizados a partir de dados geográficos abertos.",
        en: "Personalized tourist routes built from open geographic data.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa aplicada · app geográfico", en: "Applied research · geo app" },
    org: "UNISANTOS",
    team: { pt: "Equipe de 5", en: "Team of 5" },
    period: { start: "2026", end: null },
    status: "research",
    visibility: "private",
    stack: ["Python", "Django", "PostGIS", "React Native", "Docker"],
    visual: { kind: "app" },
    problem: {
        pt: "Apps de turismo listam lugares, mas montar o dia fica com você.",
        en: "Tourism apps list places, but planning the day is left to you.",
    },
    approach: {
        pt: "OpenStreetMap, Nominatim, Overpass e OSRM montam a rota pelo perfil e pelo tempo disponível.",
        en: "OpenStreetMap, Nominatim, Overpass and OSRM build the route around your profile and time.",
    },
};
