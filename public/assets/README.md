# Assets da Zênite Tech

Imagens oficiais extraídas de https://www.zenite.tech/ (site Wix), organizadas por uso.
Caminho público no app: `/assets/<pasta>/<arquivo>` (estão em `public/`).

> Observação: o site original é feito em Wix; os **ícones** de UI são do sistema do Wix
> (não há SVGs avulsos para baixar). Por isso os ícones da interface usam `lucide-react`,
> e o logotipo foi recriado fielmente em SVG (`src/components/Logo.jsx`).
> As imagens abaixo são as fotos/artes reais da marca.

## icons/ (SVGs vetoriais reais, extraídos do HTML inline do site)
> O site embute os SVGs inline (não como arquivos `.svg`). Foram extraídos, validados
> como XML (aspas nos atributos) e organizados aqui. Os ícones de solução tiveram o blob
> roxo `#413bbf` recolorido para o azul da marca `#2563EB`.
- `logo-zenite-original.svg` — **logotipo oficial** (branco + teal, para fundo escuro).
  No app, o logo é renderizado por `src/components/Logo.jsx` (mesmos paths, recolorível).
- `solucao-multiatendimento.svg`, `solucao-pabx-nuvem.svg`, `solucao-controle-acesso.svg`,
  `solucao-ponto-eletronico.svg`, `solucao-carregador-veicular.svg`,
  `solucao-rastreamento-veicular.svg` — **ícones oficiais de cada solução**
- `contato-email.svg`, `contato-whatsapp.svg`, `contato-telefone.svg`
- `ui-aspas.svg`, `ui-seta-circulo.svg`, `ui-menu.svg`, `ui-fechar.svg`,
  `ui-chevron-baixo.svg`, `ui-seta-baixo.svg`

## brand/
- `icone-zenite.png` — ícone quadrado (favicon de origem, baixa resolução)
- `whatsapp.png` — ícone do WhatsApp usado no site

## hero/
- `solucoes-tecnologicas.jpg` — arte do hero ("Soluções Tecnológicas para Empresas")

## about/
- `composite-beneficios.png` — composição institucional: pessoa + bolhas
  (Tecnologia, Segurança, Economia, Automação). Ideal para a seção "Quem Somos".

## solucoes/ (imagens de produto — banco do cliente + temporárias)
Reais (banco do cliente / cenas próprias):
- `controle-de-acesso.png` — terminal de reconhecimento facial
- `rastreamento-veicular.png` — veículo + pin/mapa
- `conciergia-atendimento-ia.png` — chatbot + dashboard de atendimento (ConciergIA: card + proofGrid + solução do WhatsApp)
- `whatsapp-ia-atendimento.png` — pessoa no celular com o bot (WhatsApp com IA)
- `avant-charge-estacao.png` — totem Avant Charge + carro (card/segmento + solução do detalhe)
- `avant-rh-ponto-eletronico.png` — terminal facial de ponto em escritório (Avant RH · proofGrid)
- `avant-rh-ponto-saude.jpg` — terminal facial de ponto em UBS (Avant RH · solução)
- `guardia-*`, `painel-chamada-*`, `camaras-frias-*`, `escolas-*`, `predio-hero/garagem-ev.webp` — cenas por solução/segmento
- `friosafe-arquitetura.svg` — diagrama feito à mão (não é foto): compara o caminho com
  tag/antena/receptor/plataforma extra com o caminho do FrioSafe, que usa a leitura facial
  do GuardIA. 4:5, paleta oficial flat, sem degradê, 7 KB. A faixa de baixo é vazia de
  propósito: é onde o cartão flutuante da seção `solutionExtra` pousa.

⚠️ TEMPORÁRIAS (internet, Pexels — licença livre p/ uso comercial; trocar por reais):
- `pabx-atendente.jpg`, `pabx-central.jpg`, `pabx-equipe.jpg`, `pabx-atendente-vertical.jpg` — PABX (atendimento)
- `conciergia-equipe.jpg`, `conciergia-atendente.jpg` — ConciergIA (equipe / atendente vertical)
- `avant-charge-recarga.jpg`, `avant-charge-conectando.jpg` — Avant Charge (carro carregando / plugue)
- `avant-rh-ponto-app.jpg` — Avant RH (ponto por app) — **a mais fraca, priorizar troca**
- `predio-lobby-premium.jpg`, `predio-lazer-premium.jpg`, `predio-automacao.jpg` — Prédio Inteligente

Removidas nesta versão: `zipy-multiatendimento.png`, `pabx-em-nuvem.png`, `whatsapp-ia-hero.webp`
(artificiais/desalinhadas) e `carregador-veicular.png` (mostrava marca concorrente "WallBox").
Obs.: `predio-lobby.webp`/`predio-piscina.webp`/`predio-painel.webp` seguem em uso APENAS pela
página de segmento condomínios (a de solução Prédio Inteligente já migrou para as temporárias).

## segmentos/
- `academias.png` — academia com catracas de controle de acesso
- `escolas.png` — aluna na catraca facial Zênite (banco de imagens do cliente)
- `comercio-servicos-demo.jpg` — ⚠️ DEMONSTRATIVA (Unsplash): atendente + PDV; trocar por foto real

## ambientes/ (fotos da sede)
- `fachada.png` — fachada (Zênite Tech + Avant Business)
- `letreiro-fachada.png` — close do letreiro 3D (alta resolução)
- `recepcao.png` — recepção/lounge com logo na parede (alta resolução)
- `sala-de-reuniao.png` — sala de reunião

## clientes/ (logos/avatares de depoimentos)
- `colegio-new-way.png`, `guaraves.png`, `clinica-top.png`,
  `dra-fabiola-dunda.png`, `francisco.png`, `assessoria.jpg`

## depoimentos/reels/ (frames de depoimentos em vídeo do Instagram @zenite.tech)
Frames recortados (rosto enquadrado, sem legenda) dos Reels de clientes reais.
Cada card em `videoTestimonials` (content.js) leva ao Reel correspondente.
- `gardenia-newway.jpg` — Gardênia Sabóia, Coordenadora · Colégio New Way
- `fabio-guaraves.jpg` — Fabio Coutinho, Diretor Comercial · Grupo Guaraves
- `roberto-peixoto.jpg` — Dr. Roberto Peixoto · Roberto Peixoto Advocacia
- `roberto-cavalcante.jpg` — Roberto Cavalcante, Contador · Assessoria Contábil
- `edma-aprender.jpg` — Edma Dantas, Diretora Educacional · Escola Aprender

## depoimentos/ (capas de vídeos do YouTube @ZeniteTech)
- `colegio-new-way-video.jpg` — Relógio de Ponto · Educação
- `roberto-peixoto-video.jpg` — WhatsApp e PABX · Jurídico
- `guaraves-video.jpg` — PABX · Indústria/Comércio
- `clinica-do-coracao-video.jpg` — PABX · Saúde
- `assessoria-contabil-video.jpg` — PABX · Contabilidade

Links e rotas reais centralizados em `src/data/links.js`.

## blog/ (capas dos artigos migrados do blog Wix)
149 capas + 4 imagens inline, todas **webp otimizadas** (~40–150 KB; transform do wixstatic
`fit/w_1200,q_85`). Nome = slug ASCII do post (`<slug>.webp`; inline: `<slug>-N.webp`).
Referenciadas por `src/data/blog/posts.js` (campo `cover`) e pelos JSONs de conteúdo.
Migração: 2026-08-04, origem `https://www.zenite.tech/blog`.
