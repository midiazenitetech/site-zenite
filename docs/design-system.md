# Design System — Zênite Tech

Identidade oficial da marca aplicada ao site. Fonte da verdade em código: o bloco
`@theme` de `src/index.css`. **Sempre usar os tokens**; nunca cores soltas.

## Paleta (cores sólidas, contraste sempre oposto)

| Cor | Hex | Token(s) | Uso |
|---|---|---|---|
| Azul-marinho (navy) | `#213057` | `brand-700`, `ink` | Institucional principal: fundos escuros, títulos/texto, ícones |
| Azul-petróleo | `#014171` | `brand-600` | Apoio, blocos de seção, links/eyebrows, destaque sólido (`.text-gradient`) |
| Azul-ciano | `#50C0DB` | `accent-400` | Acento (o ".tech" do logo, realces). **NUNCA em texto corrido** |
| Roxo | `#3D47A3` | `grape-500` | Acento **RARO**: só CTAs de alta ênfase, texto branco. Entra onde antes havia verde |
| Cinza-branco | `#FAFAFA` | `surface-soft` | Fundo neutro base (`.bg-aurora`) |
| Branco | `#FFFFFF` | `surface` | Superfície padrão |

Escala completa de `brand-50…900`, `accent-400…600`, `grape-500/600`, `ink`/`ink-soft`/`ink-muted`,
`surface`/`surface-soft`, `hairline` e sombras (`shadow-soft`/`card`/`glow`) estão no `@theme` de `src/index.css`.

## Tipografia

- **Poppins** — títulos e marca (`--font-display`, classe `font-display`).
- **Montserrat** — corpo (`--font-sans`, padrão do body).
- Carregadas via Google Fonts em `index.html`. Títulos `h1–h4` já vêm com `font-display`, cor `ink` e `letter-spacing: -0.02em` (regra em `@layer base`).

## Regras-chave

1. **SEM degradês.** Superfícies e botões são sólidos; `bg-gradient-*` é proibido. **Exceção consagrada única:** o **letterbox de vídeo do ProofGrid** (`VIDEO_BG` navy→petróleo em `SolucaoDetalhePage.jsx`) — preenche a sobra ao redor da thumbnail de vídeo (mostrada inteira via `contain`, bordas mascaradas), só no desktop; é recorte funcional, não decoração. Fora disso, degradê de preenchimento — mesmo entre tons da marca — não é permitido. (Fades para `transparent`/máscaras não são degradê de cor.)
2. **Contraste oposto.** Fundo claro → elemento escuro; fundo escuro → elemento claro. Ícone em tile navy (`bg-brand-700`) com glifo branco; sobre ciano, usar navy.
3. **Tailwind v4 — regras base em `@layer base`.** CSS de elemento fora de camada vence as utilitárias no v4; por isso `h1–h4 { color: ink }` está dentro de `@layer base`, senão sobrescreveria `text-white` e criaria texto escuro em fundo escuro. **Sempre conferir contraste em seções dark.**
4. **`.text-gradient` é nome legado** — hoje renderiza cor **sólida** petróleo (`brand-600`). Mantido para não refatorar usos.
5. **lucide-react não tem ícones de marca** (Instagram/Facebook/YouTube/WhatsApp). Usar rótulo de texto ou SVG inline recolorido (fonte de vetores: svgviewer.dev).

## Utilitários de estilo (em `src/index.css`)

- `.bg-aurora` — fundo neutro sólido (`surface-soft`).
- `.glass` — vidro translúcido (branco 82% + blur 14px + hairline + `shadow-card`).
- `.glass-menu` — variante **sólida** para painéis de menu (translucidez deixaria o conteúdo vazar por trás).
- `.grid-pattern` — grade de pontos/linhas com máscara radial (decor de fundo).

## Componentes e motion

- **Grafismos compartilhados** em `src/components/ui/Decor.jsx`: `Dots`, `PlusMark`, `RadarPulse`, `LogoStack`.
- **Parallax** em `src/components/ui/Parallax.jsx`: `<MouseParallax>` (provider) + `<Floaty depth amplitude duration>` (flutuação + parallax de cursor; `pointer-events-none`; desativa em `prefers-reduced-motion`).
- **Tiles de ícone em vidro**: `bg-white/60 backdrop-blur border-white/70 shadow`.
- **Cards do hero de solução**: `w-40/w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[...] backdrop-blur-md`, legenda `text-[11px] font-semibold text-brand-700`.
- **Ilustrações** (`src/components/illustrations/`): `motion.svg` `viewBox="0 0 600 470"`, paleta flat fixa (NAVY/PETROL/CYAN + fundo `#eaf2f8` + pele), animações discretas em loop. Detalhes na skill `/pagina-solucao` (Passo 4).
- **Micro-interações**: hover troca ícone navy→ciano; `focus-visible` em todos os cards/CTAs.
- **`prefers-reduced-motion`**: respeitado globalmente em `src/index.css` (anula animações/transições).
- Para animar `Link` do router use `motion.create(Link)` (não `motion(Link)`, depreciado no Framer v12).

## Tons de seção (páginas de solução)

O componente `Section` aceita `tone` = `white | soft | tint (brand-50) | dark (brand-800)` e `decor` (camada
atrás do conteúdo). Cadência típica alterna claro/escuro para evitar "muito branco". Ver `docs/content-model.md`.
