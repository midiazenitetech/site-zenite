---
name: revisao-marca
description: Revisar código/telas contra a identidade visual oficial da Zênite (paleta em tokens, sem degradês, contraste oposto, tipografia, motion, ícones). Usar quando o usuário pedir para "revisar a marca/identidade", "conferir se está no padrão visual", "checar contraste/tokens/degradê" ou antes de entregar uma UI nova.
---

# Revisão de marca (Zênite)

Conferir se uma tela/código respeita a **identidade oficial**. Fonte da verdade em
código: o bloco `@theme` de `src/index.css`. Referência: `docs/design-system.md`.
Esta skill é o **checklist de auditoria** + verificações automáveis.

## Regras inegociáveis (o que auditar)

1. **SEM degradês.** Superfícies e botões são cores **sólidas**. `bg-gradient-*`,
   `from-`/`via-`/`to-`, `linear-gradient`/`radial-gradient` **em preenchimento**
   são proibidos. (Exceção tolerada: `linear-gradient` de **linhas 1px** para
   grade decorativa, como em `.grid-pattern` — não é degradê de cor.)
2. **Tokens, nunca cor solta.** Usar `brand-*`, `accent-*`, `grape-*`, `ink`,
   `ink-soft`, `ink-muted`, `surface`, `surface-soft`, `hairline`. Hex cru no JSX
   (`#…`, `text-[#…]`, `bg-[#…]`) é violação — salvo casos já consagrados no
   projeto (`var(--color-…)` é OK, é token).
3. **Contraste sempre oposto.** Fundo claro → elemento escuro; fundo escuro →
   elemento claro. Ícone em tile navy (`bg-brand-700`) → glifo branco; sobre ciano
   → navy. ⚠️ No **Tailwind v4**, regras de `@layer base` (`h1–h4 { color: ink }`)
   podem vencer utilitárias → **título escuro em fundo escuro** é o erro clássico.
   Conferir toda seção dark com a skill `/verificacao-visual`.
4. **Paleta oficial:**
   | Cor | Hex | Token | Uso |
   |---|---|---|---|
   | Navy | `#213057` | `brand-700`/`ink` | fundos escuros, títulos, ícones |
   | Petróleo | `#014171` | `brand-600` | apoio, blocos, eyebrows, `.text-gradient` |
   | Ciano | `#50C0DB` | `accent-400` | acento/realce — **nunca em texto corrido** |
   | Roxo | `#3D47A3` | `grape-500` | acento **RARO**: só CTA de alta ênfase, texto branco |
   | Cinza-branco | `#FAFAFA` | `surface-soft` | fundo neutro (`.bg-aurora`) |
5. **Tipografia:** títulos/marca em **Poppins** (`font-display`; `h1–h4` já vêm
   com ela via `@layer base`); corpo em **Montserrat** (padrão do body).
6. **Ícones:** `lucide-react` **não tem ícones de marca** (Instagram/Facebook/
   YouTube/WhatsApp) — rótulo de texto ou SVG inline recolorido. Nunca inventar
   import de ícone de marca do lucide.
7. **Motion/acessibilidade:** micro-hover troca ícone navy→ciano; `focus-visible`
   em cards/CTAs; `prefers-reduced-motion` já é respeitado globalmente — não
   reintroduzir animação que ignore isso.

## Varreduras automáticas (Grep) — sinais de violação

Rodar na área alterada (ajustar caminho). Achado ≠ culpa automática: confirmar no
contexto, mas cada hit merece olhar.

- **Degradê:** `bg-gradient-|from-\[?#|via-|to-\[?#|linear-gradient|radial-gradient`
  (filtrar os usos legítimos de grade de linhas 1px).
- **Hex cru no JSX/CSS de componente:** `#[0-9a-fA-F]{3,6}` em `src/**/*.jsx`
  (esperado zero fora de `index.css`/ilustrações de paleta fixa).
- **Cor arbitrária Tailwind:** `(text|bg|border|from|to)-\[#`.
- **`.text-gradient`** — é **nome legado** que hoje renderiza cor **sólida**
  (petróleo `brand-600`); presença é OK, não é degradê.

## Onde o hex é esperado (não é violação)

- `src/index.css` (`@theme` — a definição dos tokens).
- `src/components/illustrations/*Illustration.jsx` — **paleta flat fixa** das
  ilustrações (NAVY/PETROL/CYAN + fundo `#eaf2f8` + pele). É intencional.
- `solutionThemes`/cards do hero em `SolucaoDetalhePage.jsx` podem ter sombras
  `rgba(33,48,87,…)` (sombra tonalizada em navy) — OK.

## Zona cinzenta e exceções consagradas (não reportar como erro)

- **Verde do WhatsApp `#25d366`** (`WhatsAppButton.jsx`, botões "Falar no WhatsApp"):
  **exceção consagrada** — é a cor oficial do canal (reconhecimento), não a paleta
  da marca. OK hardcoded.
- **Fades para `transparent`** (`linear-gradient(..., transparent)`, `mask-image`,
  `-webkit-mask`): são **recorte/esmaecimento**, não degradê de cor de preenchimento.
  OK (ex.: máscaras de foto no `FeaturedTestimonial`, letterbox de vídeo).
- **Letterbox de vídeo do ProofGrid** (`VIDEO_BG` navy→petróleo em
  `SolucaoDetalhePage.jsx`): **exceção consagrada** — preenche a sobra ao redor da
  thumbnail de vídeo (mostrada inteira via `contain`, bordas mascaradas), só no
  desktop. É recorte funcional, não decoração → **não reportar**.
- **Fora dessa exceção, degradê de preenchimento entre tons da MESMA família
  (navy↔petróleo) AINDA é degradê** e viola a regra 1 — reportar e preferir cor sólida.

## Coerência de conteúdo com a marca

Além de cor/tipo, checar **consistência factual** dos números da marca:
**+34 anos**, **+2.800 clientes**, **99,9%**, **+160 mil equipamentos**. Divergência
(ex.: "33 anos" numa página e "+34 anos" em `stats`) é um achado a reportar.

## Saída da revisão

Listar os achados priorizados (arquivo:linha + regra violada + correção sugerida).
Se for pedido para **corrigir**, aplicar trocando por tokens/cor sólida e então
rodar `/verificacao-visual` para confirmar que o contraste continua correto.
Se nada violar, dizer explicitamente que a tela está aderente à identidade.
