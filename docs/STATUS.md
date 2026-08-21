# STATUS do projeto

> Documento **vivo**: atualizar quando algo mudar. Última revisão: 2026-08-04.

## Páginas de solução (rota `/solucoes/:slug`)

Todas as **11 soluções** têm página de detalhe completa (dados + `solutionThemes` + ilustração própria):

`conciergia`, `whatsapp-com-ia`, `pabx`, `guardia`, `escolas`, `painel-de-chamada`,
`camaras-frias`, `friosafe`, `avant-rh`, `avant-charge`, `predio-inteligente`.

**FrioSafe** (2026-08-21, rota `/solucoes/friosafe`): controle ocupacional de exposição ao
frio em supermercado (Art. 253 da CLT e NR-36), sub-solução do GuardIA. É a única página com
**17 seções**: usa os 5 blocos opcionais (ver `content-model.md`) porque a copy de origem
tem 22 seções, preservada em `docs/fontes/friosafe-copy-original-2026-08-20.md`. Não
confundir com `camaras-frias`, que segue existindo e trata de **monitoramento de
temperatura** (as duas reaproveitam as fotos `solucoes/camaras-frias-*`).

Nova solução no futuro = usar a skill `/pagina-solucao` (cobre os 6 entregáveis).

## Páginas institucionais

Existem e roteadas: Home, Soluções, Segmentos, Quem Somos, Produtos, Fale Conosco, Trabalhe Conosco, 404.
(Refino de UI/UX dessas páginas: acompanhar conforme demanda do cliente.)

## Blog (2026-08-04) — MIGRADO PARA DENTRO DO SITE

- **149 posts** migrados do blog Wix (`www.zenite.tech/blog`) com conteúdo completo,
  capas otimizadas em webp e links internos reescritos. Ver `docs/content-model.md` (seção Blog).
- Rotas: `/blog` (listagem com busca + filtro por 10 categorias curadas, deep-link via
  `?categoria=`/`?busca=`) e `/blog/:slug` (artigo com barra de progresso, compartilhar,
  relacionados, CTA). Navbar (menu Empresa) e Footer apontam para a rota interna.
- QA visual aprovado (6 rotas × desktop/mobile, 0 erros de console).

## Desempenho (2026-08-10) — otimizado e medido

- Mobile **64 → 86** · Desktop **66 → 100** · SEO **92 → 100** · Acessibilidade e Boas
  práticas seguem em **100**. LCP mobile de 24,3 s para 3,8 s; CLS zerado.
- Home: **14,2 MB → 988 KB**. `public/assets`: 100 MB → 21 MB.
- Detalhes, regras para não regredir e como medir: **`docs/desempenho.md`**.
- ⚠️ Imagem nova no site = WebP na largura de exibição ×2, com `width`/`height` na tag.

## Anúncios no blog (2026-08-10)

- Sistema de banners **direcionados** (por categoria/slug/palavras do artigo) em `/blog`,
  `/blog/todos` e nas páginas de post — trilho lateral (≥1280px) e inserções entre parágrafos.
- 10 formatos padrão de mercado, com arte diferente para mobile e desktop em cada posição;
  suporta **jpg, png, webp e gif animado**. Ver `docs/content-model.md` (seção Anúncios).
- **Artes ainda não existem**: todo slot exibe o "criativo-casa" (bloco em HTML com a
  identidade da marca) até o designer entregar os arquivos em `public/assets/ads/`
  (especificação no README de lá). Nenhum espaço fica vazio nesse meio-tempo.
- QA visual aprovado em 3 rodadas (4 rotas × 390/1024/1280/1440/1536): sem overflow,
  sem erro de console, sticky do trilho validado por medição de rolagem.

## UI/UX

- **GuardIA** (`/solucoes/guardia`): todas as seções revisadas (2026-07-02); é a referência de padrão visual.
- **Home**: adequada ao mesmo padrão visual (grafismos compartilhados em `components/ui/Decor.jsx`).

## Organização / infra (feito em 2026-07-07)

- `src/components/` reorganizado em `layout/ sections/ illustrations/ ui/`.
- `src/assets/` (vazia) removida.
- `.gitignore` ignora pastas de trabalho pesadas (`Área de Tranferência/`, `Screenshots Site Zênite/`, `Referências/`).
- Documentação de contexto criada: `CLAUDE.md` + `docs/`.
- **`README.md` reescrito** para descrever o projeto real (não é mais o boilerplate do Vite).
- **Skills** (canônica em `Skills/` + registro em `.claude/skills/`): `pagina-solucao`, `pagina-institucional`, `ingestao-conteudo`, `verificacao-visual`, `revisao-marca`.
- **Agentes** (`.claude/agents/`): `pesquisador-conteudo`, `qa-visual`, `revisor-marca`.
- **Memórias enxugadas/desduplicadas**: históricos longos viraram stubs que apontam para docs/skills; órfã removida.

## Pendências conhecidas

- **Assets placeholder** aguardando decisão/entrega do cliente em algumas soluções/segmentos (fotos reais) — ver handoff.
- **PNGs pesados** antigos (soluções/depoimentos genéricos) ainda por otimizar (as capas do blog já nasceram otimizadas).
- Git + deploy **ativos**: GitHub `midiazenitetech/site-zenite` → Vercel (`git push` na `main` = build).
- ⚠️ **O domínio ainda não é servido pela Vercel**: `www.zenite.tech` e `zenite.tech` apontam
  para o Wix (DNS). Enquanto isso não mudar no registrador, o que a Vercel publica só é
  visível por quem está logado na conta — as URLs `*.vercel.app` do projeto estão atrás do
  Vercel Authentication. Trocar o DNS = tirar o site Wix do ar; é decisão do cliente.

## Decisões/planos em aberto

- **Organização de skills, agentes e MDs — CONCLUÍDA** (2026-07-07): Fundação (MDs) ✅ → Skills ✅ → Agentes ✅ → Limpeza das memórias ✅.
