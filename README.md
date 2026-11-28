# Personal Portfolio

Portfólio de Lucas Galvão: engenharia de dados e pesquisa em eficiência de Transformers.
Publicado em <https://lucascerqueiragalvao.github.io/personal-portfolio/>.

## Identidade (v3)

"Luz vermelha num escritório escuro": o vermelho é luz, não tinta.

| Token | Valor | Uso |
|---|---|---|
| `ink` | `#0A0707` | fundo |
| `furniture` | `#140C0C` | superfícies, cards |
| `glow` | `#330000` | luz rebatida (hover, gradientes) |
| `signal` | `#FF0000` | LED: estado ativo, foco, ponto-chave (< 5% da tela) |
| `paper` / `mist` / `graphite` | `#F2ECEA` / `#D9CFCD` / `#A8999A` | texto |

Fontes self-hosted via `@fontsource`: Newsreader (títulos), Inter (texto), JetBrains Mono (dados) e
Great Vibes, usada **só** no monograma, na caixa de ferramentas e na capitular de um estudo de caso.
Tokens e regras de movimento ficam em `src/index.css`.

## Rotas

`/` · `/projects` · `/projects/:slug` · `/research` (com publicações e registro do Lattes) · `/experience` · `/experience/:slug` · `/contact`

As rotas antigas (`/home`, `/work`, `/project/:slug`, `/experiences`, `/journey`, `/reach`, `/publications`) redirecionam.
O GitHub Pages usa `public/404.html` + o script em `index.html` para deep links.

## Conteúdo

Todo o conteúdo é tipado (`src/content/types.ts`) e bilíngue (`{ pt, en }`); os JSON em `src/locales/` têm só os textos de interface.

| Arquivo | O quê |
|---|---|
| `src/content/profile.ts` | nome, links, CVs, `lastUpdated` |
| `src/content/now.ts` | caixa de ferramentas (iniciais cursivas) |
| `src/content/projects/*.ts` | projetos (ilustração em `visual`, empresa em `company`); ordem e filtros de tecnologia em `projects/index.ts` |
| `src/content/experiences.ts` | linha do tempo profissional |
| `src/content/education.ts` | formação |
| `src/content/publications.ts` | artigos, resumos, apresentações e prêmios |
| `src/content/research-data.ts` | números do benchmark OPT-6.7B usados no gráfico da pesquisa |

**Novo projeto:** crie `src/content/projects/<slug>.ts` exportando um `Project` e adicione-o em `projects/index.ts`.
Só `slug`, títulos, `kind`, `category`, `type`, `org`, `period`, `status`, `visibility`, `stack` e `visual` são obrigatórios;
seções vazias não aparecem. Use `draft: true` para deixar um projeto pronto para preencher: ele aparece em `npm run dev` e some do build.

Projetos privados (`visibility: "private"` ou `"nda"`) nunca levam link de código nem dados internos
(nomes de projeto GCP, IPs, e-mails, clientes).

## Desenvolvimento

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run build     # tsc + vite, saída em dist/
npm run preview   # simula o base path /personal-portfolio/
```

O deploy roda em `.github/workflows/pages.yml` a cada push na `main`.

Docker continua disponível (`docker compose up --build app-dev` / `app-prod`).
