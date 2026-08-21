---
name: pagina-solucao
description: Criar uma nova página de detalhe de solução da Zênite (rota /solucoes/:slug). Usar SEMPRE que o usuário pedir "faça a página da solução X", "crie a página do X" ou equivalente. Cobre os 6 entregáveis obrigatórios — dados, copy, TEMA do hero (elementos flutuantes próprios), ilustração animada própria, assets e verificação — para a página sair 100% personalizada, sem cair no fallback da GuardIA.
---

# Criar página de detalhe de solução (Zênite)

Modelo data-driven: `SolucaoDetalhePage.jsx` renderiza 12 blocos a partir de
`src/data/solutionDetails.js`. Adicionar a entrada ativa automaticamente a rota
`/solucoes/<slug>`, os links do menu e da página /solucoes (via `solutionLink`).

## ⚠️ A regra de ouro — NUNCA entregar só a entrada de dados

Uma página de solução **NÃO está pronta** com apenas a entrada em
`solutionDetails.js`. O hero tem **elementos flutuantes e uma ilustração
animada POR SOLUÇÃO** resolvidos por:

```js
// SolucaoDetalhePage.jsx
const theme = solutionThemes[slug] || solutionThemes.guardia  // ← FALLBACK!
```

Se o slug não estiver em `solutionThemes`, a página cai no tema da **GuardIA**
(tiles de reconhecimento facial, cards "Reconhecendo…"/"Acesso liberado" e a
ilustração de catracas) — elementos que **não condizem** com a solução. Isso já
aconteceu (Avant RH e Avant Charge) e foi apontado como erro pelo usuário.

## Checklist mestre (6 entregáveis, todos obrigatórios)

1. **Base em `src/data/content.js`** — a solução precisa existir no array
   `solutions` (senão a página redireciona para /solucoes). Confira `id`
   (= slug da rota), `name`, `title`, `description`, `icon`, `image`, `tags`,
   e `parent` se for sub-solução de ConciergIA/GuardIA.
2. **Copy pesquisada** — buscar a página correspondente no site oficial.
3. **Entrada dos 12 blocos** em `src/data/solutionDetails.js`.
4. **Tema do hero** em `solutionThemes` (`SolucaoDetalhePage.jsx`): 6 tiles,
   leftCard e rightCard **contextuais e próprios da solução**.
5. **Ilustração animada própria** em `src/components/illustrations/<Nome>Illustration.jsx`
   (é ela que aparece — e anima — no hero do MOBILE).
6. **Verificação com screenshots reais** (desktop + mobile) e entrega da URL
   `http://localhost:3000/solucoes/<slug>`.

Trabalhar de forma autônoma, em pt-BR, e ao final entregar as URLs
(`localhost:3000` e, se a rede estiver liberada, `192.168.254.81:3000`).

---

## Passo 1 — Pesquisa de copy (ordem de prioridade — regra do cliente)

1. **Prints em `Screenshots Site Zênite/`** (páginas do site real de produção
   **zenitetech.com**; padrão de URL `/solucoes/<menu>/<slug>`): recortar o
   print em seções (System.Drawing no PowerShell) e ler os crops.
2. **zenitetech.com direto** — é SPA: WebFetch não pega tudo; usar
   playwright-core/puppeteer-core headless no scratchpad para extrair
   `img[src+alt]` e o texto renderizado. Obs.: em algumas páginas o FAQ não
   expõe as respostas no DOM (só perguntas) → redigir as respostas com os
   fatos da própria página.
3. **Site antigo `www.zenite.tech`** via WebFetch (URLs em `src/data/links.js`
   → `solucoesRoutes`; sem rota óbvia, tentar `/solucoes/<slug>`), pedindo
   extração literal e completa: títulos, problemas, benefícios,
   funcionalidades, métricas, diferenciais, FAQs, depoimentos, CTAs.
4. **Vídeos**: canal da Zênite via RSS
   `youtube.com/feeds/videos.xml?channel_id=UCAvozGfh0iI740TIkayOC6A`.
5. O que faltar, redigir por conta própria no tom das páginas existentes
   (GuardIA/ConciergIA como referência de voz): direto, benefício antes de
   recurso, dor concreta, números defensáveis — nunca inventar métricas
   absurdas; seguir o padrão ("+34 anos", "+2.800 clientes").
- Público e ângulo: adaptar a dor ao comprador da solução (escola, condomínio,
  estabelecimento, RH, frota…).

## Passo 2 — Entrada em `solutionDetails.js` (12 blocos)

Adicionar a entrada no **final do objeto** `solutionDetails`, com comentários
numerados como as demais. Ícones: importar de `lucide-react` no topo do
arquivo (conferir o que já está importado; **nunca usar ícones de marca**).

Schema campo a campo (● obrigatório, ○ opcional):

1. **hero** — ● `badge`, ○ `badgeIcon`, ● `titleLead` (termina com espaço),
   ● `titleAccent` (vira gradiente), ● `subtitle`, ● `primaryCta {label,to}`,
   ● `secondaryCta {label,href}` (WhatsApp), ● `metrics` — **exatamente 4**
   itens `{ count | value, prefix?, suffix?, label, icon }`
   (`count` = número animado; `value` = string fixa tipo '24/7', '−40%').
2. **proofGrid** — geometria FIXA e idêntica em todas as soluções (regra do
   cliente): o aspect do contêiner trava a altura; a coluna do meio não estica.
   Imagens: `horizontalImage` + ● `horizontalImageLabel` e `verticalImage` +
   ● `verticalImageLabel` (sem o `*Image`, o label vira `MediaPlaceholder` —
   usar quando não há foto no acervo), ○ `*ImagePos` (object-position),
   ○ `video { youtubeId, poster, label, orientation? }` — ocupa o slot da sua
   orientação: horizontal (padrão) → coluna 1, vertical (Shorts) → coluna 3. A
   thumbnail aparece **INTEIRA** (`object-contain`, nada cortado) sobre o `VIDEO_BG`
   (degradê navy→petróleo) com as bordas dissolvidas por máscara: o degradê só
   preenche a **sobra** (topo/base no horizontal; laterais no vertical), **apenas no
   desktop** (no mobile o slot horizontal é 16:9 → capa exata, sem máscara). É
   **exceção consagrada** à regra "sem degradê" (letterbox de vídeo, não decoração);
   ● `metric { count, prefix?, label, sub, logos[4] }` (sem eyebrow/title,
   sem `suffix`), ● `testimonial { quote, author, role, org }` —
   **quote CURTA (~55 caracteres)**, senão quebra a grade.
3. **problem** — ● `eyebrow`, `title` + `titleAccent`, ● `intensifier`
   (frase de urgência), ● `cta`, ● `items` — **5 dores** concretas.
4. **solution** — ● `eyebrow`, ● `dream` ("Imagine…"), ● `title`+`titleAccent`
   (nome da solução), ● `desc`, `image` OU ● `imageLabel` (placeholder),
   ● `points` — **2 itens** `{ title: '+ Algo', text }`, ● `cta`.
5. **featured** — ● `quote`, `author`, `role`, `org`,
   ● **`photo` é OBRIGATÓRIA** (é background com fades; sem foto da solução
   usar ambiente: `/assets/ambientes/recepcao.png`, `sala-de-reuniao.png`,
   `fachada.png`, `letreiro-fachada.png` — evitar repetir a mesma nas páginas).
6. **howItWorks** — ● `eyebrow`, `title`+`titleAccent`, `subtitle`,
   ● `steps` — **4 ou 5** `{ icon, title, text }` (NUNCA 3: a linha do tempo
   desalinha no desktop, o grid é cols-4), ● `cta`.
7. **gains** — ● labels `beforeLabel`/`afterLabel` ("Sem o X"/"Com o X"),
   ● `before` e `after` — **5 itens cada**, espelhados na ordem, ● `cta`.
8. **why** — ● 4 itens `{ icon, title, text }`. Diferenciais Zênite: 34 anos,
   suporte humano/local, LGPD, implantação ágil, ecossistema integrado
   (citar integração com GuardIA/ConciergIA quando fizer sentido), ● `cta`.
9. **packageInfo** — ● `desc`, ● `items` — **10 itens** `{ icon, label }`, ● `cta`.
10. **cases** — ● **3 itens** `{ org, logo, author, role, location, quote }`.
    Logos reais em `/assets/clientes/`; sem cliente real usar
    `/assets/brand/icone-zenite.png` com org genérica ("Condomínio parceiro").
11. **faq** — ● **6 itens** `{ q, a }` (respostas completas, reusando os números
    da página), ● `ask { placeholder, fallbackMessage }` — personalizar:
    `'Olá! Vim pela página do X e tenho uma dúvida.'`.
12. **finalCta** — ● `title`, `text`, `primaryCta`, `secondaryCta`,
    ○ `tagline` (3 promessas separadas por ' · ').

CTAs internos sempre `paths.faleConosco`; WhatsApp sempre `contato.whatsapp`.

**Copy que não cabe nos 12 blocos:** existem 5 chaves OPCIONAIS (`gainsExtra`,
`whyExtra`, `problemExtra`, `solutionExtra`, `featuredExtra`) que reaproveitam os
mesmos componentes de seção e só renderizam quando a chave existe. Usar essas chaves em vez
de criar layout novo. Tabela de posições em `docs/content-model.md`; exemplo pronto na
solução `friosafe` (17 seções).

## Passo 3 — Tema do hero em `solutionThemes` (OBRIGATÓRIO)

Em `src/pages/SolucaoDetalhePage.jsx`, adicionar ao objeto `solutionThemes`:

```js
'meu-slug': {
  tiles: [Icone1, ..., Icone6],   // 6 ícones lucide do universo da solução
  leftCard: <MeuProcessoCard />,   // card "processo acontecendo"
  rightCard: <GrantedCard title="Resultado confirmado" feed={MEU_FEED} />,
  Illustration: MinhaIllustration,
},
```

- **tiles**: 6 ícones que ambientam a solução (importar no topo do arquivo).
- **leftCard**: criar um card novo no padrão dos existentes (`ScanCard`,
  `ChatCard`, `UraCard`, `TempCard`, `CallCard`, `NotifyCard`): contêiner
  `w-40`/`w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md`,
  uma mini-cena animada com framer-motion (pulso de opacidade/escala,
  equalizer, linha de scan…) e legenda
  `text-[11px] font-semibold text-brand-700` terminada em "…"
  (ex.: "Carregando…", "Monitorando 24/7…").
- **rightCard**: normalmente `<GrantedCard title="…" feed={FEED} />` com um
  **feed próprio** de 4 itens `{ name, time }` que alterna a cada 3,2s
  (ver `ACCESS_FEED`, `PABX_FEED`, `FRIO_FEED`) — dados verossímeis da solução.
  ⚠️ O card renderiza `{name} · {time}` em `w-56` com `truncate`: a linha
  completa precisa ter **≤ ~16 caracteres** ("Ana B." + "07:58" OK;
  "Ana Beltrão · Entrada" trunca). Verificar no screenshot.
- Os cards aparecem só em telas xl; os tiles a partir de lg. **Ambos devem
  contar a história DESTA solução** — nada de reaproveitar cards de outra
  página, a menos que o contexto seja realmente o mesmo.

## Passo 4 — Ilustração animada própria (OBRIGATÓRIA)

Criar `src/components/illustrations/<Nome>Illustration.jsx` seguindo a linguagem das
existentes (`illustrations/CamarasFriasIllustration.jsx` é a referência mais limpa):

- `motion.svg` com `viewBox="0 0 600 470"`, `role="img"`, `aria-label`
  descritivo, `className={'h-auto w-full ' + className}` e entrada
  `initial={{ opacity: 0, y: 12 }} → animate` (0.7s, ease `[0.22,1,0.36,1]`).
- **Paleta fixa** (identidade oficial, flat, sem degradê):
  `NAVY #213057 · NAVY_DK #18233f · PETROL #014171 · CYAN #50c0db ·
  fundo #eaf2f8 · pele #f2c9a8/#e3b18c`.
- Composição em camadas: (1) palco — retângulo arredondado `#eaf2f8` +
  círculos ciano translúcidos + grade de pontinhos + linha de chão;
  (2) a cena da solução — o "hardware"/contexto (carregador na parede,
  catraca, relógio de ponto…), de preferência com uma pessoa interagindo;
  (3) trilhas tracejadas ciano com **bolinhas percorrendo o caminho**
  (dado → nuvem → celular é um enredo que funciona);
  (4) um selo/badge branco flutuante com micro-conteúdo;
  (5) acentos flutuantes (círculo ciano, quadradinho petróleo girando).
- Animações discretas e em loop (`repeat: Infinity`, 1.6–6s, easeInOut):
  displays piscando, ondas de sinal, vapor, flutuação vertical.
- Importar no `SolucaoDetalhePage.jsx` e referenciar no tema. É essa
  ilustração que dá vida ao hero no mobile — **sem ela não há animação
  mobile própria**.

## Passo 5 — Assets

- Prioridade: 1º acervo local (`Get-ChildItem public/assets -Recurse`
  filtrando pelo tema); 2º baixar do site real (`zenitetech.com/assets/*`
  via scrape); 3º `MediaPlaceholder` (via `*Label` sem `*Image`) — os rótulos
  devem descrever a foto ideal para facilitar a troca futura.
- ⚠️ **Nunca baixar arquivos direto em `public/`** — derruba o Vite (EBUSY no
  watcher). Baixar no scratchpad e mover depois (ou reerguer o servidor).
- Se surgir foto nova para a solução, atualizar também `image` na entrada de
  `content.js` (cards da home/soluções).

## Passo 6 — Verificação (obrigatória antes de entregar)

1. Servidor em `localhost:3000` (porta fixa). Screenshots com
   `playwright-core` + Edge (`channel: 'msedge'`, headless) — nunca abrir o
   navegador do usuário.
2. Capturar: **desktop 1440px** (hero com os flutuantes visíveis + fullPage) e
   **mobile 390px** (hero mostrando a ilustração própria animada).
3. **Artefato conhecido**: no fullPage, seções `whileInView` ainda não
   reveladas saem em branco — não é bug. Validar essas seções com capturas por
   viewport, rolando até cada uma (`scrollIntoViewIfNeeded` + ~900ms) — ou
   neutralizar temporariamente os variants em `src/lib/motion.js` e reverter.
   Outra pegadinha: Edge headless tem largura mínima (~500px) em alguns
   cenários — se uma captura mobile sair "cortada", validar a 500px antes de
   suspeitar do site.
4. Checklist visual: flutuantes/tiles/cards do hero condizem com a solução
   (NÃO podem ser os da GuardIA); ilustração própria no mobile; métricas do
   hero corretas; placeholders com rótulos; FAQ abre; sem erros no console
   (`page.on('pageerror')`).
5. Entregar com resumo + URLs de pré-visualização.

## Armadilhas já cometidas (não repetir)

- ❌ Esquecer `solutionThemes` → hero da GuardIA em página de outra solução.
- ❌ Não criar a Illustration → mobile sem animação própria.
- ❌ `featured.photo` ausente → imagem quebrada (o campo não tem placeholder).
- ❌ Repetir a mesma foto de ambiente em várias páginas sem necessidade.
- ❌ Julgar a página "quebrada" pelo fullPage (artefato do whileInView).
- ❌ Ícones de marca no lucide (não existem/proibidos no projeto).
