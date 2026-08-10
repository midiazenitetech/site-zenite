// Catálogo de FORMATOS de anúncio (dimensões padrão de mercado / IAB adaptadas ao
// layout do site) e de POSIÇÕES (slots) que combinam um formato para mobile e outro
// para desktop.
//
// A arte de cada formato deve ser entregue EXATAMENTE nas dimensões abaixo
// (jpg, png, webp ou gif animado). Especificação para o designer:
// `public/assets/ads/README.md`.
//
// `densidade` controla o layout do criativo-casa (placeholder desenhado em HTML
// enquanto a arte real não existe):
//   compacta = faixa baixa (conteúdo em linha) · media = bloco · ampla = cartaz alto.

export const AD_FORMATS = {
  // ---- Horizontais ----
  billboard: { id: 'billboard', label: 'Billboard', w: 970, h: 250, orientacao: 'horizontal', densidade: 'media' },
  leaderboard: { id: 'leaderboard', label: 'Leaderboard', w: 728, h: 90, orientacao: 'horizontal', densidade: 'compacta' },
  bannerMovel: { id: 'bannerMovel', label: 'Banner móvel', w: 320, h: 100, orientacao: 'horizontal', densidade: 'compacta' },
  faixaLarga: { id: 'faixaLarga', label: 'Faixa larga', w: 970, h: 90, orientacao: 'horizontal', densidade: 'compacta' },

  // ---- Blocos ----
  retangulo: { id: 'retangulo', label: 'Retângulo médio', w: 300, h: 250, orientacao: 'bloco', densidade: 'media' },
  retanguloGrande: { id: 'retanguloGrande', label: 'Retângulo grande', w: 336, h: 280, orientacao: 'bloco', densidade: 'media' },
  quadrado: { id: 'quadrado', label: 'Quadrado', w: 250, h: 250, orientacao: 'bloco', densidade: 'media' },

  // ---- Verticais ----
  meiaPagina: { id: 'meiaPagina', label: 'Meia página', w: 300, h: 600, orientacao: 'vertical', densidade: 'ampla' },
  arranhaCeu: { id: 'arranhaCeu', label: 'Arranha-céu', w: 160, h: 600, orientacao: 'vertical', densidade: 'ampla' },
  cartazMovel: { id: 'cartazMovel', label: 'Cartaz móvel', w: 320, h: 400, orientacao: 'vertical', densidade: 'ampla' },
}

export const formatoPorId = (id) => AD_FORMATS[id] ?? null

// Proporção no formato aceito por `aspect-ratio` do CSS.
export const razaoDoFormato = (id) => {
  const f = AD_FORMATS[id]
  return f ? `${f.w} / ${f.h}` : '16 / 9'
}

// Nome legível usado no rodapé do criativo-casa e na documentação: "300×250".
export const medidaDoFormato = (id) => {
  const f = AD_FORMATS[id]
  return f ? `${f.w}×${f.h}` : ''
}

/**
 * POSIÇÕES (slots). Cada uma declara o formato de mobile e o de desktop — o
 * componente troca a arte no breakpoint `lg` (1024px) via <picture>, então o
 * navegador baixa apenas o arquivo da tela em uso.
 *
 * `larguraMax` limita o slot para que o criativo nunca seja esticado além do
 * tamanho nativo da arte (evita imagem borrada).
 */
export const AD_SLOTS = {
  // --- Página de post ---
  'post-topo': {
    id: 'post-topo',
    descricao: 'Abaixo da capa, antes do primeiro parágrafo',
    mobile: 'bannerMovel',
    desktop: 'leaderboard',
    larguraMax: 728,
  },
  'post-corpo-a': {
    id: 'post-corpo-a',
    descricao: 'Entre parágrafos (1ª inserção) — faixa horizontal',
    mobile: 'bannerMovel',
    desktop: 'leaderboard',
    larguraMax: 728,
  },
  'post-corpo-b': {
    id: 'post-corpo-b',
    descricao: 'Entre parágrafos (2ª inserção) — bloco editorial',
    mobile: 'cartazMovel',
    desktop: 'retanguloGrande',
    larguraMax: 336,
  },
  'post-corpo-c': {
    id: 'post-corpo-c',
    descricao: 'Entre parágrafos (3ª inserção) — faixa horizontal',
    mobile: 'bannerMovel',
    desktop: 'leaderboard',
    larguraMax: 728,
  },
  // O trilho tem o bloco curto EM CIMA (rola normalmente) e o alto EMBAIXO, que
  // é o que gruda ao rolar. Invertido, o bloco de baixo nunca chegava à tela.
  'post-lateral-topo': {
    id: 'post-lateral-topo',
    descricao: 'Trilho lateral (desktop ≥1280px) — bloco de abertura, rola com a página',
    mobile: null, // não existe no mobile — o trilho é oculto
    desktop: 'retangulo',
    larguraMax: 300,
  },
  'post-lateral-fixo': {
    id: 'post-lateral-fixo',
    descricao: 'Trilho lateral — meia página que acompanha a rolagem do artigo',
    mobile: null,
    desktop: 'meiaPagina',
    larguraMax: 300,
  },
  'post-fim': {
    id: 'post-fim',
    descricao: 'Depois do artigo, antes de "Continue lendo"',
    mobile: 'cartazMovel',
    desktop: 'billboard',
    larguraMax: 768, // largura real da coluna de texto
  },

  // --- Páginas de listagem (/blog e /blog/todos) ---
  'blog-topo': {
    id: 'blog-topo',
    descricao: 'Listagem — faixa entre a abertura e as seções',
    mobile: 'bannerMovel',
    desktop: 'faixaLarga',
    larguraMax: 970,
  },
  'blog-meio': {
    id: 'blog-meio',
    descricao: 'Listagem — billboard entre seções temáticas',
    mobile: 'cartazMovel',
    desktop: 'billboard',
    larguraMax: 970,
  },
  'arquivo-grade': {
    id: 'arquivo-grade',
    descricao: 'Arquivo — ocupa uma célula da grade de artigos',
    mobile: 'retangulo',
    desktop: 'retangulo',
    larguraMax: 300, // tamanho nativo: não esticar a arte dentro da célula
    centralizado: true,
  },
  'arquivo-rodape': {
    id: 'arquivo-rodape',
    descricao: 'Arquivo — faixa acima da paginação',
    mobile: 'bannerMovel',
    desktop: 'faixaLarga',
    larguraMax: 970,
  },
}

export const slotPorId = (id) => AD_SLOTS[id] ?? null
