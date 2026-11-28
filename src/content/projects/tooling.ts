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
    type: { pt: "Transcrição ao vivo + LLM", en: "Live transcription + LLM" },
    org: { pt: "Pessoal", en: "Personal" },
    period: { start: "2026" },
    status: "done",
    visibility: "public",
    stack: ["Python", "speech-to-text", "Codex"],
    approach: {
        pt: "Captura o áudio da reunião, transcreve localmente em tempo real e sugere respostas com o Codex, sem mandar o áudio para a nuvem.",
        en: "Captures meeting audio, transcribes it locally in real time and suggests answers with Codex, without sending audio to the cloud.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/meeting-copilot" },
};

export const codexDiscordGateway: Project = {
    slug: "codex-discord-gateway",
    title: "Codex Discord gateway",
    summary: {
        pt: "Um bot do Discord que conversa com o Codex CLI rodando na minha máquina.",
        en: "A Discord bot that talks to the Codex CLI running on my machine.",
    },
    kind: "personal",
    category: "tooling",
    type: { pt: "Ferramenta para agentes", en: "Agent tooling" },
    org: { pt: "Pessoal", en: "Personal" },
    period: { start: "2026" },
    status: "done",
    visibility: "public",
    stack: ["Python", "Discord", "faster-whisper"],
    approach: {
        pt: "Mensagens de texto e de voz (transcritas com faster-whisper) viram tarefas para o Codex CLI local, com as respostas voltando para o canal.",
        en: "Text and voice messages (transcribed with faster-whisper) become tasks for the local Codex CLI, with replies posted back to the channel.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/codex-discord-gateway" },
};

export const personalPortfolio: Project = {
    slug: "personal-portfolio",
    title: { pt: "Este site", en: "This site" },
    summary: {
        pt: "React, TypeScript e um sistema visual próprio: luz vermelha num escritório escuro.",
        en: "React, TypeScript and its own visual system: red light in a dark office.",
    },
    kind: "personal",
    category: "tooling",
    type: { pt: "Portfólio", en: "Portfolio" },
    org: { pt: "Pessoal", en: "Personal" },
    period: { start: "2026" },
    status: "production",
    visibility: "public",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    approach: {
        pt: "Conteúdo tipado num só lugar, em português e inglês, com uma identidade desenhada antes do código: Newsreader, Inter, JetBrains Mono e um L em Great Vibes.",
        en: "Typed content in one place, in Portuguese and English, with an identity designed before the code: Newsreader, Inter, JetBrains Mono and a Great Vibes L.",
    },
    links: { repo: "https://github.com/LucasCerqueiraGalvao/personal-portfolio" },
};
