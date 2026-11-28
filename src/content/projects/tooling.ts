import type { Project } from "../types";

export const meetingCopilot: Project = {
    slug: "meeting-copilot",
    title: { pt: "Copiloto de reuniões", en: "Meeting copilot" },
    summary: {
        pt: "Transcrição ao vivo, local, com sugestões de resposta por LLM.",
        en: "Local live transcription with LLM answer suggestions.",
    },
    kind: "personal",
    category: "tooling",
    type: { pt: "Ferramenta", en: "Tool" },
    org: { pt: "Pessoal", en: "Personal" },
    period: { start: "2026" },
    status: "done",
    visibility: "public",
    stack: ["Python", "speech-to-text", "LLM"],
    visual: {
        kind: "terminal",
        lines: ["● listening (local)", "> “how would you design it?”", "  transcribing ...", "✓ suggestion ready"],
    },
    approach: {
        pt: "Captura o áudio, transcreve na máquina e sugere respostas, sem mandar áudio para a nuvem.",
        en: "Captures audio, transcribes on the machine and suggests answers, without sending audio to the cloud.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/meeting-copilot" },
};

export const codexDiscordGateway: Project = {
    slug: "codex-discord-gateway",
    title: "Codex Discord gateway",
    summary: {
        pt: "Um bot do Discord que conversa com o Codex rodando na minha máquina.",
        en: "A Discord bot that talks to the Codex running on my machine.",
    },
    kind: "personal",
    category: "tooling",
    type: { pt: "Ferramenta para agentes", en: "Agent tooling" },
    org: { pt: "Pessoal", en: "Personal" },
    period: { start: "2026" },
    status: "done",
    visibility: "public",
    stack: ["Python", "Discord", "faster-whisper", "LLM"],
    visual: {
        kind: "terminal",
        lines: ["> @codex fix the failing test", "  voice → faster-whisper", "  codex exec ...", "✓ 1 file changed, tests pass"],
    },
    approach: {
        pt: "Mensagens de texto e voz viram tarefas para o Codex local, e a resposta volta ao canal.",
        en: "Text and voice messages become tasks for the local Codex, and the reply comes back to the channel.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/codex-discord-gateway" },
};

export const personalPortfolio: Project = {
    slug: "personal-portfolio",
    title: { pt: "Este site", en: "This site" },
    summary: {
        pt: "React, TypeScript e uma identidade própria: luz vermelha num escritório escuro.",
        en: "React, TypeScript and its own identity: red light in a dark office.",
    },
    kind: "personal",
    category: "tooling",
    type: { pt: "Portfólio", en: "Portfolio" },
    org: { pt: "Pessoal", en: "Personal" },
    period: { start: "2026" },
    status: "production",
    visibility: "public",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    visual: {
        kind: "terminal",
        lines: ["$ npm run build", "  tsc -b ......... ok", "  vite build ..... ok", "✓ deployed to GitHub Pages"],
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/personal-portfolio" },
};
