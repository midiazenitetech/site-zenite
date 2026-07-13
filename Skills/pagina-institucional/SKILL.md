---
name: pagina-institucional
description: Criar ou editar uma página institucional da Zênite (Quem Somos, Produtos, Segmentos, Soluções, Fale Conosco, Trabalhe Conosco, 404) seguindo o padrão do projeto — PageHeader + seções alternadas, data-driven, tokens da marca e motion compartilhado. NÃO usar para páginas de detalhe de solução (rota /solucoes/:slug) — para essas, usar a skill /pagina-solucao.
---

# Criar/editar página institucional (Zênite)

Páginas institucionais são as rotas que **não** são detalhe de solução. Elas
seguem um padrão consistente: `PageHeader` no topo + seções alternadas
claro/escuro, tudo **data-driven** (lendo de `src/data/`) e com o motion
compartilhado. Trabalhar em pt-BR, de forma autônoma.

> Detalhe de solução (`/solucoes/:slug`) **não** é institucional → use `/pagina-solucao`.

## Inventário (rotas em `src/App.jsx`, dentro de `<Layout>`)

`HomePage` (`/`) · `SolucoesPage` (`/solucoes`) · `SegmentosPage` (`/segmentos`) ·
`QuemSomosPage` (`/quem-somos`) · `ProdutosPage` (`/produtos`) ·
`FaleConoscoPage` (`/fale-conosco`) · `TrabalheConoscoPage` (`/trabalhe-conosco`) ·
`NotFoundPage` (`*`). Rotas internas centralizadas em `src/data/links.js` (`paths`).

## Anatomia padrão de uma página institucional

Referência de ouro (estrutura): `src/pages/QuemSomosPage.jsx`. ⚠️ Manter os números
da marca **consistentes** com `stats` em `content.js` (**+34 anos**, +160 mil
equipamentos, +2.800 clientes, 99,9%) — não introduzir divergência factual.

1. **`PageHeader`** no topo — cabeçalho padrão (aurora + grid + breadcrumb).
   Props: `eyebrow`, `title`, `description`, `breadcrumb?` (default = title).
   ```jsx
   <PageHeader eyebrow="Quem somos" title="…" description="…" />
   ```
   (A HomePage é a exceção — compõe seções da `sections/`, sem PageHeader.)
2. **Seções alternadas** para dar ritmo (evitar "muito branco"):
   - clara: `className="px-4 py-16 sm:px-6 lg:py-20"`
   - suave/faixa: `className="border-y border-hairline bg-surface-soft px-4 py-14 sm:px-6"`
   - contêiner interno: `mx-auto max-w-6xl` (ou `max-w-5xl`/`max-w-3xl` em CTA).
3. **CTA final** — botão primário roxo + secundário WhatsApp (ver abaixo).

## Convenções obrigatórias

- **Dados**: ler de `src/data/content.js` (`stats`, `values`, `environments`,
  `clients`, `segments`, `solutions`…) e `src/data/links.js` (`paths`, `contato`).
  Não hardcodar o que já existe em dados. Ver `docs/content-model.md`.
- **Imports por subpasta** (taxonomia de `docs/arquitetura.md`): de `pages/` →
  `../components/layout/PageHeader`, `../components/ui/AnimatedCounter` etc.;
  motion de `../lib/motion`.
- **Motion**: `import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'`.
  Padrão de seção que revela ao rolar:
  ```jsx
  <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
    <motion.div variants={fadeUp}>…</motion.div>
  </motion.div>
  ```
  Para animar um `<Link>` do router: `motion.create(Link)` (não `motion(Link)`).
- **Tokens da marca** (nunca cor solta; ver `docs/design-system.md`):
  título `text-[var(--color-ink)]`; texto `text-[var(--color-ink-muted)]`;
  eyebrow `text-brand-600 uppercase tracking-[0.18em]`; destaque `.text-gradient`
  (petróleo sólido); tiles de ícone `bg-brand-700 text-white`; **sem degradê**.
- **Números animados**: `AnimatedCounter` com os campos de `stats`
  (`value`, `prefix`, `suffix`, `decimals`).
- **CTA padrão** (primário roxo interno + secundário WhatsApp):
  ```jsx
  <Link to={paths.faleConosco} className="…bg-grape-500 hover:bg-grape-600…">Fale conosco</Link>
  <a href={contato.whatsapp} target="_blank" rel="noopener noreferrer" className="glass…">Falar no WhatsApp</a>
  ```
- **Cards**: `rounded-3xl border border-hairline bg-white p-6 shadow-[var(--shadow-soft)]`;
  micro-hover (ícone navy→ciano) e `focus-visible` onde houver interação.
- **Imagens**: `loading="lazy"`, `object-cover`, do acervo `public/assets/`
  (via `content.js`). Copy/assets faltando → skill `/ingestao-conteudo`.

## Caso especial — formulário que abre o WhatsApp

O site é **estático (sem backend)**. `FaleConoscoPage` valida no cliente, monta
uma mensagem e **abre o WhatsApp** (`contato.whatsapp` / `whatsappComTexto(texto)`
de `links.js`). Qualquer "formulário" novo segue esse padrão — nunca supor POST
para um servidor. Não usar ícones de marca do lucide (não existem): rótulo de
texto ou SVG inline recolorido.

## Passo a passo

1. **Conteúdo primeiro**: se faltar copy/imagem real, rodar `/ingestao-conteudo`.
2. **Rota**: se a página é nova, adicionar em `src/App.jsx` e o caminho em
   `paths` (`links.js`); ligar no menu (`Navbar`) e/ou rodapé se fizer sentido.
3. **Montar a página** com `PageHeader` + seções alternadas, lendo de `src/data/`.
4. **Verificar** com a skill `/verificacao-visual` (desktop + mobile, contraste,
   sem erros de console).
5. **Entregar** com resumo + URL `http://localhost:3000<rota>`.

## Armadilhas (não repetir)

- ❌ Hardcodar conteúdo que já vive em `content.js`/`links.js`.
- ❌ Cor fora dos tokens ou degradê (viola a identidade).
- ❌ Supor backend em formulário (é sempre WhatsApp).
- ❌ Título escuro em fundo escuro (no v4, `@layer base` vence utilitárias —
  conferir contraste em seção dark na verificação visual).
- ❌ Import cruzando subpasta errada (seguir a taxonomia de `arquitetura.md`).
- ❌ Divergência factual com a marca (ex.: usar "33 anos" onde o padrão é
  "+34 anos" — manter os números consistentes com `stats`).
