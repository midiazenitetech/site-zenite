# Arquitetura

## Roteamento

- SPA multi-página com **react-router-dom v7**. `BrowserRouter` em `src/main.jsx`.
- Rotas em `src/App.jsx`, todas dentro de um `<Route element={<Layout />}>`:

| Rota | Página |
|---|---|
| `/` (index) | `HomePage` |
| `/solucoes` | `SolucoesPage` |
| `/solucoes/:slug` | `SolucaoDetalhePage` (data-driven; ver `content-model.md`) |
| `/segmentos` | `SegmentosPage` |
| `/segmentos/:slug` | `SegmentoDetalhePage` (data-driven; ver `segmentDetails.js`) |
| `/quem-somos` | `QuemSomosPage` |
| `/produtos` | `ProdutosPage` |
| `/blog` | `BlogPage` (home EDITORIAL: destaque + seções curadas de `blog/editorial.js`; a barra encaminha para o arquivo) |
| `/blog/todos` | `BlogArquivoPage` (arquivo completo: busca ao vivo + categoria + paginação via `?categoria=`/`?busca=`/`?pagina=`) |
| `/blog/:slug` | `BlogPostPage` (artigo; conteúdo lazy de `src/data/blog/content/<slug>.json`) |
| `/fale-conosco` | `FaleConoscoPage` |
| `/trabalhe-conosco` | `TrabalheConoscoPage` |
| `*` | `NotFoundPage` |

- **`Layout`** (`components/layout/Layout.jsx`) = `Navbar` + `<Outlet>` + `Footer` + `ScrollToTop` + `WhatsAppButton` (o botão flutuante aparece em todas as páginas).
- Navegação interna usa `<Link>`/`<NavLink>`. Para animar com Framer, `motion.create(Link)`.

## Taxonomia de componentes (`src/components/`)

Reorganizada em 2026-07-07. Ao criar componente novo, colocar na subpasta certa:

- **`layout/`** — `Layout`, `Navbar`, `Footer`, `PageHeader`.
- **`sections/`** — seções da home e blocos de página: `Hero`, `Solutions`, `Platform`, `Differentials`, `Segments`, `Results`, `Testimonials`, `About`, `CtaSection`, `Stats`.
- **`illustrations/`** — SVGs animados por solução (`*Illustration.jsx`, 10 hoje).
- **`ui/`** — primitivos/utilitários: `AnimatedCounter`, `Decor`, `Logo`, `Parallax`, `Placeholders`, `ScrollToTop`, `WhatsAppButton`.

Convenção de import: de `pages/` → `../components/<sub>/X`; entre componentes → `../ui/X`, `../sections/X` etc.
(dentro da mesma subpasta, `./X`).

## Páginas

- **`HomePage`** compõe as seções (ordem): Hero → Solutions → Platform → Differentials → Segments → Results → Testimonials → About → CtaSection.
- Páginas institucionais usam **`PageHeader`** no topo (hero padrão: aurora + grid + eyebrow + breadcrumb).
- **`SolucaoDetalhePage`** renderiza os 12 blocos a partir de `solutionDetails.js` + tema/ilustração por slug.
- **`FaleConoscoPage`** tem formulário com validação client-side que monta uma mensagem e **abre o WhatsApp** (site é estático, sem backend).

## Peças transversais

- **`PageHeader`** — cabeçalho padrão das páginas internas.
- **`ScrollToTop`** — rola ao topo / âncora ao trocar de rota.
- **`WhatsAppButton`** — botão flutuante global (`fixed bottom-5 right-5`); link de `contato.whatsapp`.
- **`Logo`** (`ui/Logo.jsx`) — SVG recriado; texto navy + ".tech" ciano; prop `light` para fundo escuro.
- **`src/lib/motion.js`** — variantes Framer compartilhadas (`fadeUp`, `scaleIn`, `stagger`, `reveal`).

## Dados

Tudo em `src/data/` (`content.js`, `links.js`, `solutionDetails.js`) — ver `docs/content-model.md`.

## Build

- `vite.config.js`: porta fixa **3000** (`strictPort`, `host: true` para rede), watcher ignora pastas de trabalho pesadas (evita EBUSY). `dist/` é o build de produção.
- `npm run build` dispara antes o `prebuild` = `scripts/gera-sitemap.js`, que regrava
  `public/sitemap.xml` e `public/robots.txt` a partir dos dados reais (soluções, segmentos
  e os posts do blog). Por isso o sitemap nunca fica desatualizado.
- **Carregamento por rota**: só a home entra no pacote inicial; as demais páginas usam
  `lazy()` + `<Suspense>` em `App.jsx`. Ver `docs/desempenho.md`.

## Deploy (Vercel)

- `vercel.json` tem o rewrite de SPA. O `source` usa um *negative lookahead*
  (`/((?!.*\.[a-zA-Z0-9]+$).*)`) para **não** capturar caminhos com extensão: sem isso,
  `/robots.txt` e `/sitemap.xml` recebiam o HTML do site com status 200 e o Google lia
  uma página em vez do robots.
- ⚠️ **`vercel.json` não aceita chaves fora do schema** — nem uma `"comment"`. Qualquer
  propriedade extra faz o deploy falhar inteiro com "Deployment failed" e um link para a
  documentação de configuração. Comentário sobre essas regras vive aqui, não no JSON.
- O Linux da Vercel é **sensível a maiúsculas** nos caminhos de import; o Windows não.
  Um import com caixa trocada passa no dev local e quebra só no build remoto.
