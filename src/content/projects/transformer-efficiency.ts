import type { Project } from "../types";

export const transformerEfficiency: Project = {
    slug: "transformer-efficiency",
    title: {
        pt: "Eficiência computacional em operadores de Transformers: quantização vs. pruning",
        en: "Computational efficiency in Transformer operators: quantization vs. pruning",
    },
    summary: {
        pt: "Pruning e INT8 medidos juntos, de operadores isolados até OPT 6.7B, numa única GPU.",
        en: "Pruning and INT8 measured together, from isolated operators up to OPT 6.7B, on one GPU.",
    },
    intro: {
        pt: "Números menores e pesos zerados prometem Transformers mais rápidos. Numa única GPU, de operadores isolados até o OPT-6.7B, a quantização só de pesos economizou memória mas ficou mais lenta, e o que ficou mais rápido pagou em qualidade.",
        en: "Smaller numbers and zeroed weights promise faster Transformers. On one GPU, from isolated operators up to OPT-6.7B, weight-only quantization saved memory but ran slower, and what got faster paid in quality.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa", en: "Research" },
    org: "LPCIAD · UNISANTOS",
    role: { pt: "Estudante pesquisador", en: "Student researcher" },
    period: { start: "2026", end: null },
    status: "research",
    visibility: "public",
    stack: ["Python", "PyTorch", "CUDA", "TorchAO"],
    visual: { kind: "chart", variant: "scatter" },
    metrics: [
        { value: "1.756×", label: { pt: "ganho no prefill", en: "prefill speedup" } },
        { value: "+165%", label: { pt: "perplexidade", en: "perplexity" } },
    ],
    research: {
        authors: "L. C. Galvão, W. S. Oliveira",
        affiliation: "LPCIAD, Universidade Católica de Santos",
        advisor: "Prof. Dr. Walter Silva Oliveira",
        lab: {
            pt: "LPCIAD · Laboratório de Projetos de Circuitos Integrados Analógicos e Digitais",
            en: "LPCIAD · Analog and digital integrated circuit design lab",
        },
        award: {
            pt: "2º lugar, Melhores Artigos · I Simpósio de Ciência de Dados das FATECs, 2026",
            en: "2nd place, Best Papers · I Simpósio de Ciência de Dados das FATECs, 2026",
        },
        question: {
            pt: "Quando um formato numérico mais barato realmente deixa um Transformer mais barato de rodar?",
            en: "When does a cheaper number format actually make a Transformer cheaper to run?",
        },
        setup: [
            { label: "Hardware", value: "NVIDIA RTX 4070 Ti SUPER · CUDA" },
            {
                label: { pt: "Operadores", en: "Operators" },
                value: {
                    pt: "Projeções lineares · scaled dot-product attention · multi-head attention",
                    en: "Linear projections · scaled dot-product attention · multi-head attention",
                },
            },
            { label: { pt: "Modelos", en: "Models" }, value: "OPT 1.3B → 6.7B" },
            {
                label: { pt: "Técnicas", en: "Techniques" },
                value: {
                    pt: "Magnitude pruning · esparsidade 2:4 · INT8 weight-only e dinâmico (TorchAO)",
                    en: "Magnitude pruning · 2:4 sparsity · INT8 weight-only and dynamic (TorchAO)",
                },
            },
            { label: "Frameworks", value: "NumPy · PyTorch · TensorFlow/Keras" },
        ],
        finding: {
            pt: "Blocos INT8 dinâmicos ganharam velocidade real no prefill do OPT-6.7B, e a perplexidade disparou.",
            en: "Dynamic INT8 blocks gained real prefill speed on OPT-6.7B, and perplexity shot up.",
        },
        meaning: {
            pt: "Compressão é uma troca entre qualidade, latência e memória; reportar só uma esconde as outras duas.",
            en: "Compression trades quality, latency and memory; reporting only one hides the other two.",
        },
        citation:
            "GALVÃO, L. C.; OLIVEIRA, W. S. Eficiência Computacional em Operadores de Transformers: Comparação entre Quantização e Pruning. In: I Simpósio de Ciência de Dados das FATECs, 2026.",
        notes: [
            {
                pt: "Cada resultado é salvo com o hash da sua configuração, então todo número do artigo pode ser rastreado até uma execução.",
                en: "Every result is stored with a hash of its configuration, so each number in the paper can be traced back to a run.",
            },
            {
                pt: "Os ganhos são medianas com intervalo de confiança de 95%, não a melhor execução.",
                en: "Speedups are reported as medians with 95% confidence intervals, not best runs.",
            },
            {
                pt: "Prefill é a fase que lê o prompt inteiro de uma vez, antes de o modelo começar a gerar tokens.",
                en: "Prefill is the phase that reads the whole prompt at once, before the model starts generating tokens.",
            },
        ],
    },
    links: {
        paper: "https://github.com/LucasCerqueiraGalvao/scientific-initiation/blob/main/output/pdf/paper_ic_transformers.pdf",
        repo: "https://github.com/LucasCerqueiraGalvao/scientific-initiation",
    },
    featured: true,
};
