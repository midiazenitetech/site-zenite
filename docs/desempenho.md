# Desempenho

> Otimização feita em 2026-08-10. Medições com Lighthouse (o motor do PageSpeed
> Insights) contra a URL pública do deploy.

## Resultado

| | Antes | Depois |
| --- | --- | --- |
| Desempenho (mobile) | 64 | **86** |
| Desempenho (desktop) | 66 | **100** |
| Acessibilidade | 100 | 100 |
| Práticas recomendadas | 100 | 100 |
| SEO | 92 | **100** |
| LCP mobile | 24,3 s | **3,8 s** |
| LCP desktop | 4,5 s | **0,7 s** |
| CLS | 0,06 / 0,147 | **0** |
| Peso da home | 14.200 KB | **988 KB** |

## O que foi feito

**Imagens** — era 90% do problema. 82 arquivos PNG/JPG viraram WebP
redimensionado para o tamanho em que aparecem na tela, com folga de 2× para
telas retina. `public/assets` caiu de 100 MB para 21 MB.

**Fontes** — Poppins e Montserrat passaram a ser servidas pelo próprio site
(`public/assets/fonts` + `src/fontes.css`). O `<link>` do Google Fonts bloqueava
a renderização por ~1 s. A Montserrat é variável: **um arquivo atende os cinco
pesos**. Fontes por página: 156 KB → 45 KB.

**JavaScript** — todas as rotas carregam sob demanda, menos a home (`lazy()` +
`<Suspense>` em `App.jsx`). Pacote inicial: 920 KB → 395 KB (114 KB comprimido).

**SEO** — `robots.txt` e `sitemap.xml` passaram a existir de verdade; antes o
rewrite do `vercel.json` os capturava e devolvia o HTML do site.

**Estabilidade (CLS 0)** — a imagem do hero declara `width`/`height` e tem
`fetchPriority="high"`, com preload injetado **apenas na home**.

## Regras para não regredir

1. **Nunca comitar PNG/JPG de foto.** Converta para WebP antes, na largura de
   exibição × 2. Referência: as capas do blog têm ~88 KB; as fotos antigas do
   site tinham 1,2 MB.
2. **Imagem nova = `width` e `height` na tag**, senão a página "pula" (CLS).
   Abaixo da dobra, `loading="lazy"`.
3. **Página nova = rota `lazy()`** em `App.jsx`, salvo se for parte da home.
4. **Post ou solução nova**: o sitemap se atualiza sozinho no build
   (`scripts/gera-sitemap.js`). Não editar `public/sitemap.xml` à mão.
5. **Peso novo de fonte** exige um `@font-face` — a Montserrat já cobre 100–900
   com um arquivo só.

## O que ainda limita o mobile (86)

O LCP mobile é **render delay**: a imagem já está baixada, mas nada pinta até o
React montar — comportamento de aplicação que renderiza no navegador. Passar
disso exigiria **pré-renderizar o HTML** (SSG), uma mudança de arquitetura que
vale discutir se o alvo for 95+ no celular. As sobras menores são ~62 KB de
JavaScript não usado e ~170 KB de imagens ainda maiores que o necessário em
telas pequenas (resolvível com `srcset`).

## Como medir de novo

```bash
npm run build && npx vite preview --port 4173
npx lighthouse@12 http://localhost:4173/ --form-factor=mobile --screenEmulation.mobile \
  --only-categories=performance,accessibility,best-practices,seo --view
```

Para valer como referência, meça na **URL pública** — em `localhost` não há CDN
nem compressão do servidor, e o número sai pessimista.
