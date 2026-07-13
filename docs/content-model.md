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

### Além dos dados: tema e ilustração (por solução)

Uma página de solução **não** está pronta só com a entrada de dados. Em `SolucaoDetalhePage.jsx`:

- **`solutionThemes[slug]`** — hero personalizado: `{ tiles: [6 ícones], leftCard, rightCard, Illustration }`.
  **Sem entrada aqui, a página cai no tema da GuardIA** (fallback errado). Cada solução tem a sua.
- **`Illustration`** — SVG animado próprio em `src/components/illustrations/<Nome>Illustration.jsx` (é o que anima no hero mobile).

> Para criar/editar uma solução, use **sempre** a skill `/pagina-solucao`, que cobre os 6 entregáveis
> obrigatórios (dados, copy, tema, ilustração, assets, verificação).
