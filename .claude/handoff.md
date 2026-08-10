# Handoff — retomar aqui

> Nota de continuidade entre sessões. Sempre a mais recente (sobrescrita).
> Atualizado: 2026-08-10.

## ✅ TUDO COMMITADO E PUBLICADO — `main` em `d8b05bc` (10/08)

Fim do acúmulo que vinha desde 16/07. Cinco commits hoje: blog + hiperlinks SEO +
anúncios + favicon + quem-somos + segmentos (`2d8aa80`), e depois toda a otimização de
desempenho (`135d638`, `20cbd68`, `d8b05bc`). Working tree limpo, sincronizado com o
remoto, último build da Vercel com sucesso.

### Onde o site está no ar
- **https://site-zenite-sable.vercel.app** — alias público do projeto, aberto a qualquer
  um (foi por ele que o PageSpeed conseguiu medir). Use este link para mostrar ao cliente.
- As URLs de *deployment específico* (com hash, ex.: `site-zenite-5r88896vd-avant-mkt`)
  ficam atrás do Vercel Authentication e redirecionam para o login — não servem para
  compartilhar nem para auditoria externa.
- Conta `avant-mkt`, projeto `site-zenite`.

### ⚠️ O DOMÍNIO AINDA SERVE O WIX — é a decisão que está travando tudo
- `www.zenite.tech` → `wixdns.net` e `zenite.tech` → 185.230.63.x: o DNS **inteiro ainda
  está no Wix**. Quem digita o endereço vê o site antigo, sem blog.
- Para publicar de verdade: no painel da Vercel, adicionar `zenite.tech` e `www.zenite.tech`
  em Settings → Domains e aplicar no registrador os registros que a Vercel indicar.
  É o momento em que o site Wix sai do ar — decisão do cliente, ninguém deve fazer sozinho.

### DESEMPENHO OTIMIZADO (2026-08-10) — CONCLUÍDO, commits `135d638` + `20cbd68`
- PageSpeed: mobile **64 → 86**, desktop **66 → 100**, SEO **92 → 100**. LCP mobile
  24,3 s → 3,8 s, CLS → 0, home de 14,2 MB → 988 KB. Registro em `docs/desempenho.md`.
- 82 imagens PNG/JPG → WebP redimensionado (assets: 100 MB → 21 MB); fontes agora são
  próprias (Montserrat variável, 1 arquivo); rotas com `lazy()`; robots.txt e sitemap.xml
  reais gerados no build por `scripts/gera-sitemap.js`.
- ⚠️ **Armadilha que derrubou um deploy**: `vercel.json` NÃO aceita chave fora do schema
  (nem `"comment"`) — o build falha inteiro com "Deployment failed". Documentado em
  `docs/arquitetura.md`. O Linux da Vercel também diferencia maiúsculas nos imports.
- Pendências menores (não bloqueiam): 4 logos de cliente nasceram 150px e ficam moles em
  retina; `solucoes/escolas-entrada.webp` é 438×271 e aparece esticada em `/segmentos/escolas`
  (ambos precisam de arte nova); ~62 KB de JS não usado; `srcset` nas capas do blog.

### Detalhe do que foi publicado nesta sessão

### ANÚNCIOS NO BLOG (2026-08-10) — CONCLUÍDO nesta sessão
Sistema de banners direcionados dentro do blog. Documentado em `docs/content-model.md`
(seção "Anúncios do blog"); especificação das artes em `public/assets/ads/README.md`.

- **Arquivos novos**: `src/data/ads/formats.js` (10 formatos + as posições),
  `src/data/ads/campaigns.js` (12 campanhas), `src/lib/ads.js` (motor),
  `src/components/ads/{AdSlot,HouseCreative,AdRail}.jsx`, `public/assets/ads/README.md`.
- **Alterados**: `BlogPostPage.jsx` (grid com trilho lateral + anúncios entre parágrafos;
  cabeçalho/capa realinhados à coluna de texto), `BlogPage.jsx` (2 faixas),
  `BlogArquivoPage.jsx` (célula na grade + faixa acima da paginação).
- **Direcionamento**: pontuação por slug (+100), categoria (+50), palavras do título (+25),
  global (+5) e peso manual; campanha sem vínculo entra como preenchimento (1 ponto) para
  não repetir a mesma marca em duas posições visíveis juntas. Tudo determinístico.
- **Posições**: 7 na página de post (topo, 3 no corpo, fim, 2 no trilho lateral ≥1280px),
  2 em `/blog`, 2 em `/blog/todos`. Formato de mobile e de desktop diferentes em cada uma.
- **⚠️ Não há artes ainda**: todo slot mostra o "criativo-casa" (bloco em HTML com a
  identidade). Quando o cliente entregar os jpg/gif, é só salvar em `public/assets/ads/`
  e preencher `criativos` na campanha — sem tocar em componente.
- Build ✓ · lint só o aviso pré-existente (ScanFace) · QA visual APROVADO na 3ª rodada.
- Sobrou de melhoria cosmética (não bloqueia): a célula do 300×250 na grade de
  `/blog/todos` fica ~290px mais baixa que os cards vizinhos.

### HIPERLINKS SEO NO BLOG (2026-08-06) — CONCLUÍDO
- 149 posts com hiperlinks no corpo (copy intocada): ~524 internos + 81 externos de
  whitelist verificada (Planalto, gov.br, CERT.br, Sebrae, IBGE, ABVE, ABESE...).
- Auditoria: 0 rota interna quebrada, 0 autolink, 0 `<a>` aninhado, JSONs válidos.
  Consertados defeitos herdados do Wix (link `http://grave.Na`, 7 âncoras `#viewer-*`,
  WhatsApp com dígito errado 3044-3750 → 2750).
- Legado mantido por decisão pendente do cliente: links repetidos em posts antigos e
  externos fora da whitelist (wallbox.digital, avant.business, avantclube, TechTudo etc.).

### BLOG MIGRADO PARA DENTRO DO SITE (2026-08-04) — CONCLUÍDO
- **149 posts** do Wix com conteúdo completo. Dados em `src/data/blog/posts.js` (índice +
  10 categorias) e `src/data/blog/content/<slug>.json` (lazy via `import.meta.glob`).
- `/blog` = home editorial (`BlogPage.jsx`, sem hero — pedido do cliente): barra única que
  só encaminha → destaque → Recentes → Em alta 01–04 → 3 seções temáticas → CTA.
  Curadoria em `src/data/blog/editorial.js`.
- `/blog/todos` = arquivo (`BlogArquivoPage.jsx`): busca ao vivo + dropdown + paginação
  numerada 12/página, estado na URL (`?categoria=`/`?busca=`/`?pagina=`).
- Compartilhados: `BlogPostCard.jsx` (mobile = linha horizontal; desktop = card vertical) e
  `BlogToolbar.jsx` (filtro é um botão DENTRO do campo de busca).
- Cliente NÃO quer: hero no /blog, chips de categoria abertos, "carregar mais".
- ⚠️ lições: não pôr `inline-flex` na base de componente que recebe `hidden` via className;
  itens em contêiner `whileInView once` ficam invisíveis (usar initial/animate + key).
- Imagens: `public/assets/blog/` — 153 webp (~14 MB).

### Trabalho anterior AINDA não commitado (17/07)
- `/quem-somos` reescrita (hero split próprio) — QA aprovado.
- Imagem ÚNICA por solução (`content.js image` = fonte única).
- Segmentos `clinicas` e `comercio-servicos` criados; `escolas` em 16/07.
  Falta só `academias` para completar os segmentos.

### Pendências conhecidas
- ⚠️ Joseli ainda em "Cases" da solução `escolas` (solutionDetails ~L1126, logo INA) — cliente.
- ⚠️ Placeholders temporários: pabx-*, conciergia-*, avant-charge-conectando, avant-rh-ponto-app,
  predio-* premium, fotos genéricas dos depoimentos (~24 MB) — otimizar/trocar.
- Badge "+2,8K" no hero de /quem-somos é hidden <640px.
- Segmento `academias` não existe ainda.
- `index-*.js` em ~920 kB min (índice do blog no bundle). Não bloqueia; se incomodar,
  lazy-route nas páginas do blog.

### Próximo passo concreto
1. **Apontar o domínio para a Vercel** (ver o bloco ⚠️ no topo) — sem isso, nada do que
   foi publicado aparece para o público. É a decisão que está travando tudo.
2. Definir as artes dos anúncios (o designer segue `public/assets/ads/README.md`) —
   o mínimo para cobrir tudo é 728×90, 320×100, 300×600 e 320×400.
3. Decisões menores pendentes: limpar links repetidos/legados dos posts antigos?
   numeração "1." repetida em os-7-melhores-sistemas...? manter link portaldalogon?
4. `index.html`: a meta description ainda diz "33 anos" e cita o ZIPY; o resto do site
   fala em +34 anos. Confirmar o número com o cliente e corrigir.

## Deploy: GitHub `midiazenitetech/site-zenite` → Vercel (conta `avant-mkt`, projeto `site-zenite`).
## Push na `main` = build automático. O domínio público, porém, ainda serve o Wix.
