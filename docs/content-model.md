# Modelo de conteúdo — `src/data/`

O site é **data-driven**: as páginas leem de três arquivos em `src/data/`. Editar dados aqui
costuma bastar — pouco ou nenhum código novo. Este doc é o "schema" desses arquivos.

## `links.js` — links e rotas

- `paths` — **rotas internas do app (SPA)**, usadas na navegação via `<Link>`: `home, quemSomos, segmentos, solucoes, produtos, faleConosco, trabalheConosco`.
- `routes` — URLs absolutas do site oficial (`www.zenite.tech`), inclui `blog` e `politicaPrivacidade` (o que ainda não tem página interna aponta para lá).
- `solucoesRoutes` / `segmentosRoutes` — URLs das páginas correspondentes no site oficial (úteis como fonte de copy).
- `social` — Instagram, Facebook, YouTube.
- `contato` — `email/emailHref`, `telefone/telefoneHref`, `whatsapp` (wa.me com mensagem pré-preenchida).
- `whatsappComTexto(texto)` — gera link wa.me com mensagem custom (ex.: dúvida de FAQ).

Regra: CTAs internos usam `paths.faleConosco`; CTAs de WhatsApp usam `contato.whatsapp`.

## `content.js` — conteúdo do site

Ícones vêm de `lucide-react` (import no topo). Principais exports:

- **`nav`** — menu principal: `{ label, to, external? }`.
- **`stats`** — números institucionais: `{ value, prefix, suffix, label, decimals? }` (ex.: +34 anos, 99,9%).
- **`solutions`** — **portfólio de soluções** (o coração do site). Cada item:
  - `id` — **= slug** da rota `/solucoes/:slug` (ex.: `guardia`).
  - `name` — nome de marca (ex.: `GuardIA`). `title` — subtítulo curto. `description` — texto do card.
  - `icon` — componente lucide. `image` — foto do card (ou `null` → card usa o ícone).
  - `tags` — array curto. `href` — sempre `paths.faleConosco`. `featured?` — aparece com destaque.
  - `parent?` — id da plataforma guarda-chuva (hierarquia abaixo).
- **`allSolutions`** = `solutions`. **`highlightIds`** — ids destacados na home.
- **`solutionsTree`** — derivado: agrupa por `parent`. **Hierarquia (regra do cliente):**
  - `conciergia` (ConciergIA, guarda-chuva) → `whatsapp-com-ia`, `pabx`.
  - `guardia` (GuardIA, guarda-chuva) → `escolas`, `painel-de-chamada`, `camaras-frias`.
  - Independentes: `avant-rh`, `avant-charge`, `predio-inteligente`.
  - Nova sub-solução = só adicionar `parent`.
- **`segments`** — 4 segmentos (Condomínios, Escolas, Clínicas, Comércio & Serviços): `{ id, label, icon, href, image, description, solutions[] }`.
- **`differentials`**, **`platformBenefits`** — 4 itens `{ icon, title, text }` cada (home).
- **`testimonials`** — depoimentos em **vídeo** (YouTube): `{ client, segment, solution, poster, href }`.
- **`writtenTestimonials`** — depoimentos **escritos**: `{ quote, name, role, rating }`.
- **`clients`** — logos `{ name, logo }`. **`environments`** — fotos da sede `{ src, alt }`.
- **`values`** — valores da empresa `{ title, text }` (Quem Somos).
- **`contact`** — versão "de apresentação" do `contato` + `socials[]`.

## `solutionDetails.js` — páginas de detalhe (12 blocos)

Mapa `{ [id]: {...} }`. Adicionar uma entrada ativa automaticamente a rota `/solucoes/<id>`
e faz `solutionLink(s)` apontar para ela (usado em Navbar, home e /solucoes). Sem entrada, a
rota redireciona para `/solucoes`.

`solutionLink(s)` (helper exportado aqui): retorna `/solucoes/<id>` se houver detalhe, senão `s.href`.

**Os 12 blocos** (schema completo, campo a campo, está na skill `/pagina-solucao`, Passo 2):

1. `hero` — badge, títulos, subtitle, 2 CTAs, **4 métricas**.
2. `proofGrid` — bento de prova; **geometria fixa** (não esticar); imagens/vídeo + métrica + depoimento curto (~55 car.). Vídeo ocupa o slot da sua orientação (horizontal→col.1, vertical→col.3); a capa aparece **inteira** (`contain`) sobre o `VIDEO_BG` (letterbox navy→petróleo que esconde as bordas da thumbnail — só no desktop). Ver skill `/pagina-solucao`.
3. `problem` — eyebrow, título, intensificador, **5 dores**.
4. `solution` — "imagine…", título, descrição, imagem, **2 pontos fortes**.
5. `featured` — depoimento em destaque; **`photo` obrigatória** (é background).
6. `howItWorks` — **4–5 passos** (nunca 3: desalinha a timeline no desktop).
7. `gains` — antes→depois, **5 itens espelhados**.
8. `why` — 4 diferenciais Zênite.
9. `packageInfo` — **10 itens** do que está incluso.
10. `cases` — **3 casos** selecionáveis (logo/nome/cargo/origem/quote).
11. `faq` — **6 perguntas** + `ask` (placeholder + mensagem WhatsApp).
12. `finalCta` — título, texto, 2 CTAs, tagline opcional.

### Blocos OPCIONAIS (copy que não cabe nos 12)

Cinco chaves extras existem para copy longa. Elas **reaproveitam os mesmos componentes de
seção** dos blocos padrão e só são renderizadas quando a chave existe, então nenhuma outra
solução muda de aparência ao adicioná-las:

| Chave | Componente | Onde entra na página |
|---|---|---|
| `gainsExtra` | `Gains` | depois do `featured` |
| `whyExtra` | `WhyZenite` | depois do `gainsExtra` |
| `problemExtra` | `Problem` | depois do `whyExtra` |
| `solutionExtra` | `Solution` | depois do `problemExtra` |
| `featuredExtra` | `FeaturedTestimonial` | depois do `packageInfo` |

O schema de cada uma é o do bloco padrão equivalente. A ordem foi escolhida para manter a
alternância de tons das seções (dark → soft → white → dark → white → soft).

**Quem usa:** `friosafe` (a copy de origem tem 22 seções), que fecha em **17 seções**
sem inventar layout novo. Preferir estas chaves a criar componente novo.

⚠️ Duas armadilhas ao usar `solutionExtra`/`featuredExtra`: o cartão flutuante do
`Solution` pousa no canto inferior esquerdo da imagem (a arte precisa deixar essa faixa
livre), e a `photo` do `FeaturedTestimonial` não pode repetir uma foto já usada em
outro bloco da mesma página.

### Além dos dados: tema e ilustração (por solução)

Uma página de solução **não** está pronta só com a entrada de dados. Em `SolucaoDetalhePage.jsx`:

- **`solutionThemes[slug]`** — hero personalizado: `{ tiles: [6 ícones], leftCard, rightCard, Illustration }`.
  **Sem entrada aqui, a página cai no tema da GuardIA** (fallback errado). Cada solução tem a sua.
- **`Illustration`** — SVG animado próprio em `src/components/illustrations/<Nome>Illustration.jsx` (é o que anima no hero mobile).

> Para criar/editar uma solução, use **sempre** a skill `/pagina-solucao`, que cobre os 6 entregáveis
> obrigatórios (dados, copy, tema, ilustração, assets, verificação).

## Blog (`src/data/blog/`)

Migrado do blog Wix (`www.zenite.tech/blog`) em 2026-08-04 — **149 posts**.

- **`posts.js`** (GERADO) — índice leve com `blogCategories` (10 categorias curadas) e
  `blogPosts`: `{ slug, title, excerpt, date (ISO), category, cover, coverAlt, readingMinutes }`,
  ordenado do mais recente ao mais antigo.
- **`content/<slug>.json`** (GERADOS) — corpo do artigo em blocos:
  `heading{level,html}` · `paragraph{html}` · `list{ordered,items[]}` · `quote{html}` · `image{src,alt}`.
  Carregados **sob demanda** em `BlogPostPage` via `import.meta.glob` (1 chunk por post).
- **`utils.js`** — helpers: `blogPostPath`, `categoryLabel`, `formatPostDate`, `searchPosts`
  (busca sem acento em título+resumo+categoria), `relatedPosts`, `findPost`.
- Capas/inline: `public/assets/blog/<slug>.webp` (otimizadas, ~40–150 KB, via transform do wixstatic).
- Slugs novos = ASCII kebab-case (sem acentos). Links internos entre posts e para páginas
  do site antigo foram reescritos para as rotas novas na migração.
- **Novo post** = criar `content/<slug>.json` + adicionar entrada no topo de `blogPosts` + capa em `assets/blog/`.

## Anúncios do blog (`src/data/ads/`)

Banners direcionados dentro do blog (na home editorial, no arquivo e nos artigos —
lateral e entre parágrafos). Criados em 2026-08-10.

- **`formats.js`** — dois catálogos:
  - `AD_FORMATS`: 10 formatos padrão de mercado (`billboard` 970×250, `leaderboard` 728×90,
    `retangulo` 300×250, `meiaPagina` 300×600, `bannerMovel` 320×100, `cartazMovel` 320×400…),
    cada um com `w`, `h`, `orientacao` e `densidade` (define o layout do criativo-casa).
  - `AD_SLOTS`: as posições. Cada slot combina **um formato para mobile e outro para desktop**
    (troca no breakpoint `lg`), mais `larguraMax`. Slot com `mobile: null` não existe no celular.
- **`campaigns.js`** — o inventário. Cada campanha tem `href`, `titulo`, `subtitulo`, `cta`,
  `tom` (paleta sólida), `icone` (lucide), `tipo` (`casa` | `parceiro`), `criativos` (mapa
  formato → caminho da arte) e `alvo` (direcionamento).
  - **Direcionamento**: `posts` (slug, +100) · `categorias` (+50) · `palavras` no título/resumo
    (+25) · `global` (+5) · `peso` (ajuste manual). Sem vínculo = 1 ponto, entra só como
    preenchimento para não repetir marca na mesma tela.
  - **Copy do criativo-casa**: `titulo` ≤ ~50 caracteres, `subtitulo` ≤ ~90 (as faixas de
    90–100px de altura cortam o que passar disso).
- **`src/lib/ads.js`** — motor, tudo **determinístico** (sem `Math.random`, para o anúncio não
  trocar entre renders): `escolherAnuncio`, `planejarCampanhas` (resolve vários slots sem
  repetir campanha) e `planejarAnunciosNoArtigo` (divide o texto em partes iguais e só quebra
  antes de parágrafo/subtítulo — nunca antes de lista/imagem nem logo depois de um subtítulo).
- **Componentes** (`src/components/ads/`): `AdSlot` (o espaço, com rótulo e reserva de altura),
  `HouseCreative` (o anúncio desenhado em HTML quando não há arte) e `AdRail` (trilho lateral,
  só ≥1280px).
- **Artes**: `public/assets/ads/` — jpg, png, webp ou **gif animado**. Especificação de tamanhos,
  nomes e pesos em `public/assets/ads/README.md`. Enquanto a arte não existir, o slot cai no
  criativo-casa automaticamente (nenhum espaço fica vazio).
- **Nova campanha** = uma entrada em `adCampaigns`. **Nova posição** = uma entrada em `AD_SLOTS`
  + um `<AdSlot slot="…">` na página.
