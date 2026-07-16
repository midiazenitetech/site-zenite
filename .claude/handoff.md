# Handoff — retomar aqui

> Nota de continuidade entre sessões. Sempre a mais recente (sobrescrita).
> Atualizado: 2026-07-16.

## ✅ PUBLICADO EM PRODUÇÃO (2026-07-16) — commit `7a42717`, push na `main`.
O cliente autorizou colocar no ar. `git push origin main` feito → deploy Vercel
disparado. Build local validado (exit 0, só aviso de chunk >500kB). Tudo verificado
headless (Playwright+Edge), sem erros de console relacionados às mudanças.
(Domínio de produção não confirmado nesta sessão — pedir ao cliente para validar no ar.)

### Sessão 2026-07-16
- **Fotos dos depoimentos trocadas** pelas versões em alta (melhoradas com IA pelo
  cliente, vindas de `Área de Tranferência/Depoimentos Reels/`). Agora em retrato 3:4.
  Sobrescritas com os mesmos nomes em `public/assets/depoimentos/reels/` (sem mudança
  de código): gardenia-newway, fabio-guaraves, roberto-peixoto, roberto-cavalcante,
  edma-aprender.
- **DECISÃO do cliente sobre vídeo:** MANTER como está — card abre o Reel no Instagram
  em nova aba (NÃO fazer modal que toca o vídeo). Motivo técnico registrado: Instagram
  bloqueia Reel em iframe; embed.js oficial exige script externo + só mostra prévia p/
  Reels. Os 5 mp4 baixados existem em scratchpad de sessão antiga, caso mude de ideia.
- **Depoimento em destaque (FeaturedTestimonial) — fotos genéricas de TESTE.** Banco
  em `Área de Tranferência/Depoimentos Destaque/` (10 pessoas genéricas, mesma cena de
  escritório, PAISAGEM 2752x1536) copiado p/ `public/assets/depoimentos/genericos/`
  (kebab). Trocada a foto dos 10 blocos `featured` (solutionDetails.js) + o bloco
  `testimonial` de condominios (segmentDetails.js, virou depoimento fictício de síndico).
  - **Joseli REMOVIDO dos 3 blocos de destaque** (guardia, painel-de-chamada, escolas):
    frase reescrita + atribuição anônima (Direção/Coordenação Escolar) — decisão do
    cliente "não usar Joseli agora". ⚠️ AINDA sobra 1 menção ao Joseli em solutionDetails
    na seção "Cases e depoimentos" da solução `escolas` (~L1126, com LOGO do Colégio INA,
    não foto) — NÃO mexido (fora do escopo "destaque"); confirmar com cliente se remove.
  - ⚠️ Fotos genéricas são pesadas (2,2–2,7MB cada, 10 = ~24MB) e todas o MESMO cenário
    (repetitivo entre páginas) — são placeholders de teste. Otimizar/variar depois.
  - Se o enquadramento paisagem ficar ruim, ajustar `object-position` no FeaturedTestimonial
    (SolucaoDetalhePage.jsx ~L984/994 e SegmentoDetalhePage.jsx ~L317/321) — seguro,
    pois todos os `featured` agora usam esse mesmo tipo de foto.

### Feito nesta sessão (2026-07-15) — sobre a home
1. **Depoimentos (Testimonials.jsx)** — removido o CTA "Ver no YouTube" (desktop e
   mobile). Setas do slider no DESKTOP saem para fora (centro na extremidade:
   `lg:left-0 lg:-translate-x-1/2` / `lg:right-0 lg:translate-x-1/2`); no mobile
   continuam dentro do trilho.
2. **Institucional (About.jsx)** — fundiu a antiga seção Resultados DENTRO dela
   (uma seção só, id=quem-somos): bloco topo (pilha de fotos + texto + botão AZUL
   "Conheça nossa história") → painel de indicadores navy → "Veja resultados na
   prática" + 3 vídeos. Removidos: título "Muita estrada…", selo "+34 anos", CTA
   "Fale com a gente". Componente **Results.jsx ficou ÓRFÃO** (não importado) — pode
   apagar. Coluna de fotos virou PILHA de 3 cards sobrepostos que trocam de lugar
   (auto a cada 3,6s + clique). Animação leve: só transform, `transform-gpu` +
   `will-change:transform`, zIndex fixo via style. Mobile: ordem título→cards→texto;
   pilha estreita (`max-w-[15rem]`) p/ não estourar a largura (overflow 0 em 360/390/
   414); `mb-7 lg:mb-0` p/ igualar o gap cards→texto ao gap título→cards (~24px).
3. **HomePage.jsx** ordem atual: Hero → Solutions → Platform → Differentials →
   Testimonials → Segments → About(+resultados) → Cta.
4. **Imagens das Soluções (Solutions.jsx CARD_IMG)** — trocadas por fotos do banco
   do cliente: conciergia→`/assets/solucoes/conciergia-atendimento-ia.png`,
   avant-rh→`avant-rh-ponto-eletronico.png`, avant-charge→`avant-charge-estacao.png`
   (guardia mantida). avant-rh.image no content.js também preenchido.
5. **Segmentos (content.js)** — placeholders `image:null` preenchidos:
   escolas→`/assets/segmentos/escolas.png` (banco). comercio-servicos→
   `comercio-servicos-demo.jpg` (⚠️ DEMONSTRATIVA Unsplash, trocar por foto real).

### Depoimentos em vídeo — AGORA REAIS (Instagram @zenite.tech)
Substituí os 6 demos por 5 depoimentos reais extraídos de Reels do Instagram
(baixados com yt-dlp standalone; frames extraídos via Playwright+Edge servindo o
mp4 por HTTP — file:// não decodifica VP9). `videoTestimonials` (content.js) agora
tem: id, quote (fala curta do vídeo), name, role, org, photo (frame recortado sem
legenda em `/assets/depoimentos/reels/`), url (link do Reel). `Testimonials.jsx`
agora ABRE O REEL no Instagram (nova aba) — não há mais modal do YouTube (Reels não
embutem via iframe). Pasta `clientes-demo` removida. Os 5:
- Gardênia Sabóia · Coordenadora · Colégio New Way (controle de acesso escolar)
- Fabio Coutinho · Diretor Comercial · Grupo Guaraves (PABX em Nuvem)
- Dr. Roberto Peixoto · Advogado · Roberto Peixoto Advocacia (WhatsApp + PABX)
- Roberto Cavalcante · Contador · Assessoria Contábil (biometria/controle de acesso)
- Edma Dantas · Diretora Educacional · Escola Aprender (GuardIA escolar)
⚠️ CONFERIR com o cliente: nomes lidos de crachá/cartão (Gardênia Sabóia), e NÃO
incluí cidade/UF (todos parecem ser PB/João Pessoa) — adicionar se ele confirmar.

### Pendências / follow-ups conhecidos
- **Otimizar PNGs pesados**: novas de solução 1,7–2,5MB; `recepcao.png` 2MB. Sem
  ferramenta local (magick/cwebp/sharp ausentes). Converter p/ webp+resize depois.
- **guardia.image = null** no content.js (Solutions usa CARD_IMG; card de /solucoes
  cai no ícone). GuardIA detalhe está CONCLUÍDA — não mexer nela.
- Banco de imagens do cliente em `Área de Tranferência/Banco de imagens/` tem muitas
  fotos ainda não usadas (Mobitrack, Seguranca-Publica, Frotas, Saude_*, Edu_*, etc.)
  → úteis p/ páginas de solução/segmento se pedirem.

## Deploy — inalterado
GitHub `midiazenitetech/site-zenite` (branch `main`) → Vercel. `git push` = deploy.
