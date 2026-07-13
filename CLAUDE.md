# Site Zênite — Guia do projeto

Site institucional/marketing da **Zênite Tech** (empresa de tecnologia B2B, +34 anos,
Paraíba/Brasil). Site estático (sem backend; formulários abrem o WhatsApp). Multi-página:
home + páginas institucionais + páginas de detalhe de solução em rota dinâmica.

> Este arquivo é o índice. Regras detalhadas ficam em `docs/`. Procedimentos ficam nas skills.

## Stack e comandos

- **React 19 + Vite 8 + Tailwind CSS v4 + React Router v7 + Framer Motion 12**, em **JavaScript (JSX)** — não há TypeScript.
- Ícones: `lucide-react` (⚠️ **não tem ícones de marca** — Instagram/WhatsApp etc.; usar rótulo de texto ou SVG inline).
- `npm run dev` → servidor em **http://localhost:3000** (porta fixa em `vite.config.js`).
- `npm run build` (produção) · `npm run preview` (serve o build) · `npm run lint` (oxlint).

## Regras inegociáveis

1. **Idioma: português brasileiro (pt-BR)** em toda comunicação — antes, durante e depois das ações. Código e nomes de arquivo em inglês quando fizer sentido. Ver `docs/` e a memória de idioma.
2. **Execução autônoma.** Nada que exija o usuário clicar/interagir. **Não usar o Magic MCP** (abre o navegador dele). Componentes de UI são escritos **à mão** (React + Tailwind + Framer Motion).
3. **Identidade visual** (`docs/design-system.md`): paleta fixa navy/petróleo/ciano + roxo raro; **SEM degradês**; contraste sempre oposto; usar os tokens do `@theme` (`brand-*`, `accent-*`, `grape-*`, `ink`, `surface*`).
4. **Nunca baixar arquivos direto em `public/`** — derruba o Vite (EBUSY no watcher). Baixar no scratchpad e mover depois (ver `docs/fontes-conteudo-assets.md`).
5. **Área de Transferência é temporária** — ao usar um arquivo de lá, copiar para o local permanente antes de referenciar (ver `docs/fontes-conteudo-assets.md`).
6. **Ao concluir alterações, entregar a URL de pré-visualização** `http://localhost:3000` (e `http://192.168.254.81:3000` se a rede estiver liberada).
7. **Verificação visual é headless** (Edge/Playwright), nunca abrindo o navegador do usuário (ver `docs/verificacao-visual.md`).

## Continuidade entre sessões (handoff)

O arquivo **`.claude/handoff.md`** guarda o estado para retomar o trabalho. Um hook `SessionStart`
(em `.claude/settings.json`) o injeta automaticamente no contexto no início de **toda** sessão — ou seja,
a leitura é garantida; a **escrita é responsabilidade minha**:

- **Quando atualizar:** quando o usuário sinalizar que vai encerrar/reiniciar/pausar; ao terminar um turno com trabalho relevante em aberto; quando o contexto ficar longo (risco de compactação).
- **O que incluir:** tarefa ativa e objetivo, decisões já tomadas, caminhos de arquivos-chave, o **próximo passo concreto** e eventuais bloqueios.
- **Como:** manter curto e **sobrescrever** sempre com o estado mais recente. Ao concluir a tarefa, limpar/marcar como concluída para não induzir a sessão seguinte a erro. Não gerar handoff para sessões triviais.
- Memórias (`~/.claude/.../memory/`) = fatos duráveis; `handoff.md` = "retome exatamente daqui".

## Mapa de pastas

```
src/
  App.jsx            rotas (React Router) dentro de <Layout>
  main.jsx           BrowserRouter
  index.css          @theme (design tokens) + @layer base
  pages/             uma página por rota (HomePage, SolucoesPage, SolucaoDetalhePage, ...)
  components/
    layout/          Layout, Navbar, Footer, PageHeader
    sections/        seções da home e blocos de página (Hero, Solutions, ...)
    illustrations/   ilustrações SVG animadas por solução (*Illustration.jsx)
    ui/              utilitários/primitivos (Decor, Parallax, AnimatedCounter, Logo, ...)
  data/              content.js, links.js, solutionDetails.js (fonte de dados do site)
  lib/motion.js      variantes Framer Motion compartilhadas
public/assets/       imagens/ícones servidos como /assets/... (manifesto em public/assets/README.md)
docs/                documentação de referência deste guia
Skills/              skills versionadas (canônicas); registro invocável em .claude/skills/
```

## Documentação de referência (`docs/`)

- `docs/arquitetura.md` — roteamento, inventário de páginas, taxonomia de componentes, convenções.
- `docs/design-system.md` — paleta, tokens, tipografia, motion, regras da marca.
- `docs/content-model.md` — schema de `content.js`, `links.js` e `solutionDetails.js` (os blocos das páginas de solução).
- `docs/fontes-conteudo-assets.md` — de onde vêm copy e imagens; convenções de assets.
- `docs/verificacao-visual.md` — playbook de screenshot headless (viewports, armadilhas).
- `docs/STATUS.md` — estado vivo: o que está pronto, o que falta, decisões pendentes.

## Skills

Skills versionadas ficam **canônicas em `Skills/<nome>/SKILL.md`** (conteúdo completo);
o registro invocável em `.claude/skills/<nome>/SKILL.md` tem o mesmo frontmatter + um
ponteiro para a canônica. Atualizações de processo vão sempre no arquivo da pasta `Skills/`.

- **`/pagina-solucao`** — criar/editar página de detalhe de solução (rota `/solucoes/:slug`). **Invocar SEMPRE** que for criar uma solução.
- **`/pagina-institucional`** — criar/editar páginas institucionais (Quem Somos, Produtos, Segmentos, Fale Conosco…); NÃO para detalhe de solução.
- **`/ingestao-conteudo`** — trazer copy e imagens reais da Zênite na ordem de prioridade de fontes do cliente.
- **`/verificacao-visual`** — screenshots headless (Playwright + Edge) para conferir UI sem abrir o navegador do usuário.
- **`/revisao-marca`** — auditar código/telas contra a identidade (tokens, sem degradê, contraste, tipografia).
- `ui-ux-pro-max` — pacote genérico de inteligência de UI/UX (referência de estilos/paletas).

## Agentes (`.claude/agents/`)

Subagentes especializados para delegar via a ferramenta Agent. Cada um lê a skill
canônica correspondente e devolve resultado estruturado (pt-BR).

- **`pesquisador-conteudo`** — reúne e devolve copy/assets reais de uma página/solução (usa `ingestao-conteudo`).
- **`qa-visual`** — QA visual headless de rotas do `localhost:3000`; devolve relatório (usa `verificacao-visual`).
- **`revisor-marca`** — audita código contra a identidade e reporta violações (usa `revisao-marca`).
