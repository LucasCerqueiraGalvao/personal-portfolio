import type { Project } from "../types";

export const romanNumerals: Project = {
    slug: "roman-numerals-automata",
    title: { pt: "Números romanos com autômatos", en: "Roman numerals with automata" },
    summary: {
        pt: "Reconhecer e interpretar números romanos com um AFD e uma gramática livre de contexto.",
        en: "Recognizing and interpreting Roman numerals with a DFA and a context-free grammar.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa · linguagens formais", en: "Research · formal languages" },
    org: "UNISANTOS",
    team: { pt: "Individual", en: "Solo" },
    period: { start: "2026" },
    status: "done",
    visibility: "private",
    stack: ["Python", "DFA", "CFG"],
    visual: {
        kind: "terminal",
        lines: ["$ roman MCMXCIV", "  DFA ......... accepted", "  CFG ......... M · CM · XC · IV", "✓ 1994", "$ roman IIII", "  DFA ......... rejected"],
    },
    approach: {
        pt: "Um autômato finito determinístico valida a forma do numeral e uma gramática livre de contexto interpreta o seu valor.",
        en: "A deterministic finite automaton validates the numeral’s form and a context-free grammar interprets its value.",
    },
    impact: {
        pt: "Relatório de pesquisa reconhecido pela UNISANTOS em 2026.",
        en: "Research report recognized by UNISANTOS in 2026.",
    },
};
