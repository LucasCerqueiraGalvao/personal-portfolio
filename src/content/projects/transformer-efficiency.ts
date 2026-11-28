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
        pt: "Números menores e pesos zerados prometem Transformers mais rápidos. Este estudo testa essa promessa numa única GPU de consumo, de projeções lineares e atenção isoladas até modelos OPT completos. A quantização só de pesos reduziu memória e armazenamento, mas deixou as execuções mais lentas. As variantes que ficaram mais rápidas pagaram em qualidade. Eficiência precisa ser lida como qualidade, latência e recursos ao mesmo tempo.",
        en: "Smaller numbers and zeroed weights promise faster Transformers. This study tests that promise on one consumer GPU, from isolated linear projections and attention up to full OPT models. Weight-only quantization cut memory and storage but made runs slower. The variants that did get faster paid for it in output quality. Efficiency has to be read as quality, latency and resources together.",
    },
    kind: "research",
    category: "research",
    type: { pt: "Pesquisa", en: "Research" },
    org: "LPCIAD · UNISANTOS",
    role: { pt: "Estudante pesquisador", en: "Student researcher" },
    period: { start: "2026", end: null },
    status: "research",
    visibility: "public",
    stack: ["PyTorch", "CUDA", "TorchAO"],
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
            pt: "Quando um formato numérico mais barato realmente deixa um Transformer mais barato de rodar? Pruning e quantização costumam ser reportados uma métrica por vez. Este trabalho mede erro numérico, velocidade, memória, armazenamento e qualidade de saída nos mesmos operadores e no mesmo hardware.",
            en: "When does a cheaper number format actually make a Transformer cheaper to run? Pruning and quantization are usually reported one metric at a time. This work measures numerical error, speed, memory, storage and output quality on the same operators and the same hardware.",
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
            pt: "Os blocos INT8 dinâmicos foram o caso mais claro. No OPT 6.7B chegaram a um ganho real na fase de prefill, e a perplexidade subiu muito. A precisão menor comprou tempo gastando qualidade.",
            en: "Dynamic INT8 blocks were the clearest case. On OPT 6.7B they reached a real speedup in the prefill phase, and perplexity rose sharply. Lower precision bought time by spending quality.",
        },
        meaning: {
            pt: "Escolher uma técnica de compressão é uma troca entre três coisas, não um número só. Um deploy que reporta só a memória economizada, ou só a velocidade, está escondendo as outras duas.",
            en: "Choosing a compression technique is a three-way trade, not a single number. A deployment that only reports memory saved, or only reports speed, is hiding the other two.",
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
