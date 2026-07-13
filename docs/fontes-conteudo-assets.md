# Fontes de conteúdo e assets

## Copy — ordem de prioridade (regra do cliente)

1. **Prints em `Screenshots Site Zênite/`** — páginas do site de produção **zenitetech.com** (padrão de URL `/solucoes/<menu>/<slug>`). Recortar o print em seções (System.Drawing no PowerShell) e ler os crops.
2. **`zenitetech.com` direto** — é SPA: WebFetch não pega tudo. Usar **playwright-core/puppeteer-core headless** no scratchpad para extrair `img[src+alt]` e o texto renderizado. Em algumas páginas o FAQ só traz as perguntas no DOM → redigir as respostas com os fatos da própria página.
3. **Site antigo `www.zenite.tech`** via WebFetch (URLs em `links.js` → `solucoesRoutes`). Pedir extração literal: títulos, dores, benefícios, funcionalidades, métricas, diferenciais, FAQs, depoimentos, CTAs.
4. **Vídeos** — canal @ZeniteTech via RSS: `https://www.youtube.com/feeds/videos.xml?channel_id=UCAvozGfh0iI740TIkayOC6A` (channelId achado via regex `"externalId"` no HTML do canal).
5. **O que faltar, redigir** no tom das páginas existentes (GuardIA/ConciergIA como referência de voz): direto, benefício antes de recurso, dor concreta, números defensáveis (+34 anos, +2.800 clientes — nunca inventar métrica absurda).

## Imagens — ordem de prioridade

1. **Acervo local** em `public/assets/` (filtrar por tema; manifesto em `public/assets/README.md`).
2. **Baixar do site real** (`zenitetech.com/assets/*`) via scrape.
3. **`MediaPlaceholder`** (campo `*Label` sem `*Image`) — o rótulo descreve a foto ideal para troca futura.

## Convenções de `public/assets/`

Servido como `/assets/<pasta>/<arquivo>`. Pastas: `brand/`, `hero/`, `about/`, `solucoes/`,
`segmentos/`, `ambientes/`, `clientes/`, `depoimentos/`, `icons/`. Nomes em **kebab-case**
descritivos (ex.: `camaras-frias-horizontal.png`, `escolas-hero.webp`). Ao adicionar foto nova de
uma solução, atualizar também `image` na entrada de `content.js`.

## Vetores SVG

- Fonte sugerida pelo cliente: **https://www.svgviewer.dev/** (ícones/ilustrações — útil porque `lucide-react` não tem ícones de marca). Sempre recolorir para a paleta e **embutir inline**.
- SVGs do site Wix original vêm **inline no HTML** (não como `.svg`) — extrair blocos `<svg>` e corrigir atributos sem aspas. Já extraídos para `public/assets/icons/` (logo oficial, ícones de solução/contato/UI). O logo do app usa paths reais em `components/ui/Logo.jsx`.

## Regras de ouro (armadilhas)

- ⚠️ **Nunca baixar arquivo direto em `public/`** — derruba o Vite (EBUSY no watcher). Baixar no **scratchpad** e mover depois (ou reerguer o servidor).
- ⚠️ **`Área de Tranferência/` (raiz) é temporária** — o cliente usa só para repassar arquivos e limpa periodicamente. Ao usar algo de lá, **copiar para o local permanente** antes de referenciar: imagem do site → `public/assets/<categoria>/`; print de referência → `Screenshots Site Zênite/`; copy/doc (PDF) → `Referências/`. Nunca referenciar direto de dentro dela.
