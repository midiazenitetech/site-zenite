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

## solucoes/ (imagens reais de produto)
- `zipy-multiatendimento.png` — mockup do painel ZIPY (WhatsApp multiatendimento)
- `pabx-em-nuvem.png` — dashboards do PABX em nuvem
- `controle-de-acesso.png` — terminal de reconhecimento facial
- `carregador-veicular.png` — carregador WallBox / EV
- `rastreamento-veicular.png` — veículo + pin/mapa
- (ponto eletrônico não possui imagem dedicada no site → usa ícone)

## segmentos/
- `academias.png` — academia com catracas de controle de acesso

## ambientes/ (fotos da sede)
- `fachada.png` — fachada (Zênite Tech + Avant Business)
- `letreiro-fachada.png` — close do letreiro 3D (alta resolução)
- `recepcao.png` — recepção/lounge com logo na parede (alta resolução)
- `sala-de-reuniao.png` — sala de reunião

## clientes/ (logos/avatares de depoimentos)
- `colegio-new-way.png`, `guaraves.png`, `clinica-top.png`,
  `dra-fabiola-dunda.png`, `francisco.png`, `assessoria.jpg`

## depoimentos/ (capas de vídeos do YouTube @ZeniteTech)
- `colegio-new-way-video.jpg` — Relógio de Ponto · Educação
- `roberto-peixoto-video.jpg` — WhatsApp e PABX · Jurídico
- `guaraves-video.jpg` — PABX · Indústria/Comércio
- `clinica-do-coracao-video.jpg` — PABX · Saúde
- `assessoria-contabil-video.jpg` — PABX · Contabilidade

Links e rotas reais centralizados em `src/data/links.js`.
