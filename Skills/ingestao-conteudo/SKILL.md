---
name: ingestao-conteudo
description: Trazer copy (textos) e imagens reais da Zênite para o site, na ordem de prioridade de fontes definida pelo cliente. Usar quando o usuário pedir para "buscar o conteúdo/copy de X", "trazer os textos/imagens do site oficial", "preencher a página com o conteúdo real" ou pesquisar material de uma solução/segmento/página institucional.
---

# Ingestão de conteúdo e assets (Zênite)

Preencher o site com **conteúdo real** da Zênite — nunca inventar quando existe
fonte. Referência resumida: `docs/fontes-conteudo-assets.md`. Esta skill é o
**procedimento**. Trabalhar em pt-BR e de forma autônoma.

## Copy — ORDEM DE PRIORIDADE (regra do cliente)

Seguir nesta ordem; só descer um nível quando o anterior não tiver o que falta.

1. **Prints em `Screenshots Site Zênite/`** — telas do site de produção
   **zenitetech.com** (padrão de URL `/solucoes/<menu>/<slug>`). Recortar o print
   em seções com System.Drawing (PowerShell) e **ler os crops** com Read.
2. **`zenitetech.com` direto** — é SPA; WebFetch não pega o conteúdo renderizado.
   Usar **`playwright-core` headless** no scratchpad para extrair `img[src+alt]` e
   o texto do DOM. Obs.: em algumas páginas o FAQ só traz as **perguntas** no DOM
   → redigir as respostas com os fatos da própria página.
3. **Site antigo `www.zenite.tech`** via WebFetch (URLs em `src/data/links.js`
   → `solucoesRoutes`/`segmentosRoutes`; sem rota óbvia, tentar `/solucoes/<slug>`).
   Pedir extração **literal e completa**: títulos, dores, benefícios,
   funcionalidades, métricas, diferenciais, FAQs, depoimentos, CTAs.
4. **Vídeos** — canal @ZeniteTech via RSS:
   `https://www.youtube.com/feeds/videos.xml?channel_id=UCAvozGfh0iI740TIkayOC6A`.
5. **O que faltar, redigir** no tom das páginas existentes (GuardIA/ConciergIA como
   referência de voz): direto, **benefício antes de recurso**, dor concreta,
   números defensáveis. Nunca inventar métrica absurda — seguir o padrão da marca
   (**+34 anos**, **+2.800 clientes**, **99,9%**, **+160 mil equipamentos**).
   Adaptar a dor ao comprador da solução (escola, condomínio, clínica, RH, frota…).

### Extração headless do SPA (esqueleto)

```js
const { chromium } = require('playwright-core')
const b = await chromium.launch({ channel: 'msedge', headless: true })
const p = await b.newPage()
await p.goto('https://zenitetech.com/<caminho>', { waitUntil: 'networkidle' })
await p.waitForTimeout(1500)
const texto = await p.evaluate(() => document.body.innerText)
const imgs = await p.evaluate(() =>
  [...document.querySelectorAll('img')].map((i) => ({ src: i.src, alt: i.alt })))
console.log(texto); console.log(JSON.stringify(imgs, null, 2))
await b.close()
```

## Imagens — ORDEM DE PRIORIDADE

1. **Acervo local** em `public/assets/` (filtrar por tema; manifesto em
   `public/assets/README.md`).
2. **Baixar do site real** (`zenitetech.com/assets/*`) via scrape.
3. **`MediaPlaceholder`** (campo `*Label` sem `*Image`) — o rótulo deve
   **descrever a foto ideal** para facilitar a troca futura.

## Convenções de `public/assets/`

- Servido como `/assets/<pasta>/<arquivo>`. Pastas: `brand/`, `hero/`, `about/`,
  `solucoes/`, `segmentos/`, `ambientes/`, `clientes/`, `depoimentos/`, `icons/`.
- Nomes em **kebab-case** descritivos (ex.: `camaras-frias-horizontal.png`,
  `escolas-hero.webp`).
- Ao adicionar foto nova de uma solução, atualizar também `image` na entrada de
  `src/data/content.js` (cards da home/soluções).

## Vetores SVG

- `lucide-react` **não tem ícones de marca** (Instagram/Facebook/YouTube/WhatsApp)
  — usar rótulo de texto ou **SVG inline recolorido** (fonte sugerida pelo cliente:
  https://www.svgviewer.dev/). Sempre recolorir para a paleta da marca.
- SVGs do site Wix original vêm **inline no HTML** — extrair blocos `<svg>` e
  corrigir atributos sem aspas. Ícones já extraídos ficam em `public/assets/icons/`.

## Regras de ouro (armadilhas — NÃO repetir)

- ⚠️ **Nunca baixar arquivo direto em `public/`** — derruba o Vite (EBUSY no
  watcher). Baixar no **scratchpad** e mover depois (ou reerguer o servidor).
- ⚠️ **`Área de Tranferência/` (raiz) é temporária** — o cliente usa só para
  repassar arquivos e limpa periodicamente. Ao usar algo de lá, **copiar para o
  local permanente antes de referenciar**: imagem do site → `public/assets/<cat>/`;
  print de referência → `Screenshots Site Zênite/`; copy/doc (PDF) → `Referências/`.
  Nunca referenciar direto de dentro dela.
- Onde a copy entra: soluções → `src/data/solutionDetails.js` (ver skill
  `/pagina-solucao`); home/portfólio/segmentos → `src/data/content.js`; páginas
  institucionais → na própria página (ver skill `/pagina-institucional`).

## Entrega

Ao final, resumir **de onde** veio cada parte do conteúdo (print / SPA / site
antigo / redigido) para dar rastreabilidade, e apontar o que ficou como
`MediaPlaceholder` aguardando asset do cliente.
