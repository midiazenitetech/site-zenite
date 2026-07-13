# Handoff — retomar aqui

> Nota de continuidade entre sessões. Sempre a mais recente (sobrescrita).
> Atualizado: 2026-07-08.

## Tarefa ativa: PÁGINAS DE SEGMENTO (modelo = Condomínios) — v2

Página de segmento reconstruída sob um **blueprint v2** (enxuto, reaproveitando componentes/dados,
sem duplicar as páginas de solução). Condomínios é o modelo; os próximos segmentos são só dados.

### DECISÕES DE PRODUTO (do estudo + análise crítica)
Dois PDFs de estudo estão em `Área de Tranferência/` (temporária):
`Estudo-Estrutura-Paginas-Segmento-Condominios.pdf` e `Analise-Critica-Paginas-Segmento.pdf`.
Princípio-guia: **a página de SEGMENTO qualifica e roteia; a de SOLUÇÃO aprofunda e converte.**
Não duplicar Problema/Solução/Como-funciona das soluções. Reaproveitar stats/clients/testimonials.

### ESTADO ATUAL (v2 VISUAL — layouts variados, o que está no ar)
Feedback do cliente: a v1 estava MONÓTONA (tudo card). v2 usa LAYOUTS DIVERSOS reaproveitando os
padrões-ouro do site + referências pesquisadas (timeline Cruip). Imagens: usar as `predio-*.webp`
(da solução Prédio Inteligente = prédios/lobby/garagem-EV/piscina) — perfeitas p/ condomínio e SEM
marca; resolveram a imagem provisória do hero.

**`src/pages/SegmentoDetalhePage.jsx`** — 9 seções, data-driven, rota `segmentos/:slug`:
1. Hero (aurora, breadcrumb, H1 c/ acento, CTA roxo + WhatsApp; imagem `predio-hero` + pills glass).
2. BrandsBand — reusa `<Brands/>` (MARQUEE de marcas — resolveu "logos sem slider").
3. SummaryBento — BENTO adaptado do ProofGrid: img grande (predio-lobby) + card navy "até 50%" +
   card branco "100%" + img vertical (predio-garagem-ev). AnimatedCounter.
4. WhySplit — SPLIT imagem (predio-piscina + badge "+34 anos") + lista de features com divisórias
   (NÃO é grade de cards).
5. SolutionsShowcase — cards com IMAGEM DE FUNDO (reusa estilo da home Solutions.jsx); SOLUTION_IMG
   mapeia guardia/conciergia/avant-charge/predio-inteligente→predio-painel. Usa `nameSingular`.
6. ProcessTimeline — TIMELINE zigue-zague (adaptada da Cruip): linha central + ícones alternados.
7. FeaturedTestimonial — DEPOIMENTO COM FOTO (reusa padrão da pág. de solução: foto bleed + fades).
   Foto = CENA `predio-lobby` (não há foto de síndico); citação real do acervo (New Way). object
   position ajustado. ⚠️ TROCAR por foto+depoimento reais de síndico.
8. FaqSplit — acordeão à direita + título/painel WhatsApp fixo à esquerda (useState, 1º aberto).
9. FinalCta (dark) — CTA diagnóstico + WhatsApp.
CTAs no componente `CtaButtons` (prop `light`). `predio-lobby` aparece no bento E no depoimento
(seções distantes, recortes diferentes) — trocar se incomodar.

**`src/data/segmentDetails.js`** — entrada `condominios` com `name`, `nameSingular`, `hero{...,pills}`,
`why{items}`, `solutions[]`, `process{steps}`, `faq{items}`, `cta`. Helpers `hasSegmentDetail`,
`segmentDetailPath`. Cada segmento novo = nova entrada aqui.

**`src/pages/SegmentosPage.jsx`** — card do índice vira link interno quando há detalhe.

### Verificação
Headless desktop (1440) + mobile (390), **sem erros de console**, lint OK (só warning
PRÉ-EXISTENTE: `ScanFace` não usado em `content.js`).
⚠️ ARMADILHA reveal/whileInView: em `fullPage`, seções abaixo da dobra saem em branco. Capturar com
**viewport ALTO** (ex.: 1440×5600 / 390×9000) para tudo entrar em view e disparar os reveals.
FAQ: expandir via `document.querySelectorAll('button[aria-expanded=false]').forEach(b=>b.click())`.
Script: `.../9077fbed.../scratchpad/shot-seg3.js`.

### Pendências desta página (coletar com o cliente)
- **Imagem do hero é PROVISÓRIA** (`/assets/ambientes/fachada.png` = fachada do próprio prédio da
  Zênite). Pedir foto real de condomínio.
- **Depoimento de síndico** real (nome, condomínio, cidade, foto) → substituir os do acervo na Seção 6.
- **Logos de condomínios/administradoras** clientes p/ a ProofBand.
- "**-50% de custo**" é benchmark de mercado (rotulado como referência) — validar/trocar por caso real.

### Próximo passo provável
Aguardar validação do usuário sobre a v2. Depois, replicar o template p/ Escolas, Clínicas e
Comércio & Serviços (copy nas screenshots `Screenshots Site Zênite/barra segmentos/`).

### Revisão de copy (feita) + hero V3
- Hero da HOME agora usa `imagem-hero-zenite-3d-v3.png` (hub 3D, fundo transparente).
- Tags do hero de condomínios corrigidas (removido "Clube de benefícios" sem lastro):
  Portaria inteligente · Controle de acesso · Comunicação integrada · Carregador veicular
  (espelham o subtítulo e as soluções recomendadas).
- Inconsistências de copy corrigidas: (1) "há mais de 34 anos" repetido hero+why → why reescrito
  ("gente de verdade do seu lado"); (2) "100% ... data, hora e imagem" duplicado bento+why →
  why "Rastreabilidade total" reescrito; (3) DEPOIMENTO atribuído a "Colégio New Way" (escola!)
  com citação parafraseada → convertido em FRASE-MANIFESTO na voz da Zênite ("Zênite Tech ·
  Parceira de tecnologia para condomínios"), sem atribuição falsa. TROCAR por depoimento real
  de síndico quando o cliente enviar.
- Menu (Navbar) e Footer: "Condomínios" → `/segmentos/condominios` via `hasSegmentDetail`.
- FAQ do segmento = IGUAL ao das soluções (FaqItem + WhatsAppAsk com msg pré-preenchida
  `*Segmento Condomínios* - ...`).

---
## Contexto anterior (HOME — concluído)
Hero da home (v4, atual): imagem = `mockups-hero-home-zenite.png` (PNG TRANSPARENTE; 3
celulares: WhatsApp agendando consulta / GuardIA Escola / G Cond). Funde direto no `bg-aurora`
sem máscara (a versão JPG inicial exigia `mask-image`; foi substituída). Subtítulo desceu uma
hierarquia (`text-base sm:text-lg`); imagem capada em `max-w-3xl` (768px) + `px-80` (320px)
no wrapper desktop → imagem menor/centralizada (40% da tela em 1920), seção ~1174px em 1440.
IMPORTANTE: quem governa a largura/altura da imagem é o `max-w` (o padding sozinho, sem teto,
AUMENTA a imagem em telas largas — ver histórico). P/ mudar o tamanho, ajustar o `max-w`.
**4 cards flutuantes** (componente `FloatCard` em `Hero.jsx` + `Floaty`)
espelham soluções: Ponto registrado (Avant RH), Consulta agendada (ConciergIA), Entrada
autorizada (GuardIA Condomínio), Passagem registrada (GuardIA Escola) — só desktop (lg).
Mobile: a imagem aparece logo após o H1 (sem cards). QA headless aprovado, sem erros de console.
Hero anterior (v3) usava `imagem-hero-zenite-3d-v3.png`. Arquivos: `Hero.jsx`.
