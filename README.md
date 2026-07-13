# Site Zênite Tech

Site institucional/marketing da **Zênite Tech** — empresa de tecnologia B2B com
mais de 34 anos, sediada na Paraíba (Brasil). É um **site estático** (sem backend):
os formulários montam uma mensagem e **abrem o WhatsApp**. Multi-página: home +
páginas institucionais + páginas de detalhe de solução em rota dinâmica.

## Stack

- **React 19** + **Vite 8** + **Tailwind CSS v4** + **React Router v7** + **Framer Motion 12**
- **JavaScript (JSX)** — não há TypeScript
- Ícones: **lucide-react** (⚠️ não tem ícones de marca — Instagram/WhatsApp etc.; usar rótulo de texto ou SVG inline)
- Lint: **oxlint**

## Comandos

```bash
npm install       # instalar dependências
npm run dev       # servidor de desenvolvimento → http://localhost:3000 (porta fixa)
npm run build     # build de produção (dist/)
npm run preview   # servir o build de produção
npm run lint      # oxlint
```

A porta **3000** é fixa (`strictPort` em `vite.config.js`; `host: true` expõe na rede local).

## Estrutura

```
src/
  App.jsx            rotas (React Router) dentro de <Layout>
  main.jsx           BrowserRouter
  index.css          @theme (design tokens da marca) + @layer base
  pages/             uma página por rota (HomePage, SolucoesPage, SolucaoDetalhePage, ...)
  components/
    layout/          Layout, Navbar, Footer, PageHeader
    sections/        seções da home e blocos de página
    illustrations/   ilustrações SVG animadas por solução (*Illustration.jsx)
    ui/              primitivos/utilitários (Decor, Parallax, AnimatedCounter, Logo, ...)
  data/              content.js, links.js, solutionDetails.js (o site é data-driven)
  lib/motion.js      variantes Framer Motion compartilhadas
public/assets/       imagens/ícones servidos como /assets/... (manifesto em public/assets/README.md)
docs/                documentação de referência do projeto
Skills/              skills versionadas (procedimentos); registro invocável em .claude/skills/
```

O site é **data-driven**: editar `src/data/` (`content.js`, `links.js`,
`solutionDetails.js`) costuma bastar para mudar conteúdo, sem código novo.

## Convenções essenciais

- **Idioma:** português brasileiro (pt-BR) no conteúdo; código e nomes de arquivo em inglês quando fizer sentido.
- **Identidade visual:** paleta fixa em tokens (navy/petróleo/ciano + roxo raro), **sem degradês**, contraste sempre oposto. Detalhe em `docs/design-system.md`.
- **Site estático:** qualquer formulário abre o WhatsApp (`src/data/links.js` → `contato`).

## Documentação

- **`CLAUDE.md`** — guia do projeto (índice de regras e convenções).
- **`docs/`** — referência detalhada:
  - `arquitetura.md` — roteamento, páginas, taxonomia de componentes
  - `design-system.md` — paleta, tokens, tipografia, motion, regras da marca
  - `content-model.md` — schema de `content.js` / `links.js` / `solutionDetails.js`
  - `fontes-conteudo-assets.md` — de onde vêm copy e imagens
  - `verificacao-visual.md` — screenshots headless (verificação de UI)
  - `STATUS.md` — estado vivo (o que está pronto, o que falta)
- **`Skills/`** — procedimentos reutilizáveis: `pagina-solucao`, `pagina-institucional`, `ingestao-conteudo`, `verificacao-visual`, `revisao-marca`.
