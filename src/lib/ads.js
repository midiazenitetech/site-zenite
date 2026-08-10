// Motor de anúncios do blog: escolhe QUAL campanha aparece em CADA posição e
// calcula ONDE inserir anúncios no meio do artigo.
//
// Princípio: tudo é DETERMINÍSTICO (nada de Math.random). A escolha depende do
// slug do post + da posição, então o mesmo artigo mostra sempre os mesmos
// anúncios nos mesmos lugares — sem piscar entre renders e sem "pular" o texto
// enquanto o leitor rola a página.

import { adCampaigns } from '../data/ads/campaigns'
import { normalize } from '../data/blog/utils'

/* ---------------- Direcionamento ---------------- */

const PONTOS = {
  post: 100, // campanha aponta para este artigo especificamente
  categoria: 50, // campanha cobre a categoria do artigo
  palavra: 25, // termo da campanha aparece no título/resumo
  global: 5, // campanha de cobertura geral (institucional)
}

// Hash estável (FNV-1a) — usado só para desempatar de forma reproduzível.
function hashString(texto) {
  let h = 2166136261
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function pontuar(campanha, contexto) {
  const alvo = campanha.alvo ?? {}
  let pontos = 0

  // Vitrine sem contexto (ex.: /blog sem filtro): não há o que direcionar, então
  // todo o inventário concorre em igualdade e a rotação fica a cargo do hash da
  // posição — evita que as campanhas de maior peso monopolizem a listagem.
  if (!contexto.slug && !contexto.categoria) return PONTOS.global

  if (alvo.posts?.includes(contexto.slug)) pontos += PONTOS.post
  if (contexto.categoria && alvo.categorias?.includes(contexto.categoria)) pontos += PONTOS.categoria
  if (alvo.palavras?.length && contexto.texto) {
    const achou = alvo.palavras.some((p) => contexto.texto.includes(normalize(p)))
    if (achou) pontos += PONTOS.palavra
  }
  if (alvo.global) pontos += PONTOS.global

  // Sem vínculo com o artigo, a campanha ainda entra como PREENCHIMENTO, com a
  // prioridade mínima. É o que garante inventário suficiente para nunca repetir
  // a mesma marca em duas posições visíveis ao mesmo tempo.
  if (pontos === 0) return 1

  return pontos + (alvo.peso ?? 0)
}

/**
 * Escolhe a campanha de uma posição.
 *
 * @param {object}   opts
 * @param {object}  [opts.post]      post do blog (direcionamento por slug/categoria/título)
 * @param {string}  [opts.categoria] categoria ativa, quando não há post (páginas de listagem)
 * @param {string}   opts.slot       id da posição (entra no desempate)
 * @param {string[]}[opts.excluir]   ids já usados na mesma página
 * @returns {object|null} campanha
 */
export function escolherAnuncio({ post, categoria, slot = '', excluir = [] }) {
  const contexto = {
    slug: post?.slug ?? '',
    categoria: post?.category ?? categoria ?? '',
    texto: post ? normalize(`${post.title} ${post.excerpt ?? ''}`) : '',
  }

  const ranqueadas = adCampaigns
    .map((campanha) => ({ campanha, pontos: pontuar(campanha, contexto) }))
    .filter((c) => c.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)

  if (ranqueadas.length === 0) return null

  // Prefere não repetir campanha na mesma página; se todas já apareceram,
  // repete (melhor um anúncio conhecido do que um espaço vazio).
  const disponiveis = ranqueadas.filter((c) => !excluir.includes(c.campanha.id))
  const pool = disponiveis.length > 0 ? disponiveis : ranqueadas

  // Empate no topo → rotação estável por (slug + posição).
  const topo = pool[0].pontos
  const empatadas = pool.filter((c) => c.pontos === topo)
  const indice = hashString(`${contexto.slug}|${slot}`) % empatadas.length

  return empatadas[indice].campanha
}

/**
 * Escolhe de uma vez as campanhas de VÁRIAS posições da mesma página, sem
 * repetir a mesma campanha em duas posições (a menos que o inventário acabe).
 *
 * @param {object}   opts
 * @param {object}  [opts.post]
 * @param {string}  [opts.categoria]
 * @param {string[]} opts.slots ids das posições, na ordem de importância
 * @returns {Record<string, object>} mapa posição → campanha
 */
export function planejarCampanhas({ post, categoria, slots = [] }) {
  const usadas = []
  const mapa = {}

  for (const slot of slots) {
    const campanha = escolherAnuncio({ post, categoria, slot, excluir: usadas })
    if (!campanha) continue
    mapa[slot] = campanha
    usadas.push(campanha.id)
  }

  return mapa
}

/* ---------------- Inserção no meio do artigo ---------------- */

// Posições usadas no corpo, em ordem cíclica: faixa → bloco → faixa.
const SLOTS_CORPO = ['post-corpo-a', 'post-corpo-b', 'post-corpo-c']

// Só quebramos o texto antes de um parágrafo ou de um subtítulo. Nunca antes de
// uma lista, imagem ou citação (costumam completar o parágrafo anterior).
const TIPOS_QUEBRA = new Set(['paragraph', 'heading'])

function pontoSeguro(blocks, i) {
  const atual = blocks[i]
  const anterior = blocks[i - 1]
  if (!atual || !anterior) return false
  if (!TIPOS_QUEBRA.has(atual.type)) return false
  // Um subtítulo pertence ao texto que vem logo abaixo: não separar.
  if (anterior.type === 'heading') return false
  return true
}

// Quantos anúncios cabem no corpo, conforme o tamanho do artigo.
function limitePorTamanho(total) {
  if (total >= 26) return 3
  if (total >= 15) return 2
  if (total >= 8) return 1
  return 0
}

/**
 * Calcula onde inserir anúncios no corpo do artigo.
 *
 * @param {Array} blocks blocos do post (JSON de content/)
 * @returns {Array<{indice:number, slot:string}>} inserir ANTES do bloco `indice`
 */
export function planejarAnunciosNoArtigo(blocks, opts = {}) {
  if (!Array.isArray(blocks) || blocks.length === 0) return []

  const { primeiroApos = 3, minRestante = 3 } = opts
  const max = opts.max ?? limitePorTamanho(blocks.length)
  if (max === 0) return []

  // Espaçamento proporcional ao artigo: N anúncios dividem o texto em N+1 partes
  // iguais. Num artigo longo isso evita o vício de concentrar tudo no começo e
  // deixar os dois últimos terços sem nenhum anúncio.
  const passo = blocks.length / (max + 1)
  const limite = blocks.length - minRestante
  const pontos = []

  for (let k = 1; k <= max; k++) {
    const anterior = pontos.length > 0 ? pontos[pontos.length - 1].indice : -Infinity
    // Alvo ideal, respeitando o mínimo de leitura antes do 1º anúncio e uma
    // folga de 3 blocos em relação ao anúncio anterior.
    let i = Math.max(Math.round(k * passo), primeiroApos, anterior + 3)

    while (i < limite && !pontoSeguro(blocks, i)) i++
    if (i >= limite) break

    pontos.push({ indice: i, slot: SLOTS_CORPO[pontos.length % SLOTS_CORPO.length] })
  }

  return pontos
}
