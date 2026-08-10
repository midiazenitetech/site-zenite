// Utilitários do blog — busca, datas e relacionamentos entre posts.
import { blogCategories, blogPosts } from './posts.js'

export const blogPostPath = (slug) => `/blog/${slug}`

export const categoryLabel = (id) => blogCategories.find((c) => c.id === id)?.label ?? id

// '2026-02-25' -> '25 de fevereiro de 2026' (sem Date p/ evitar fuso)
const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]
export function formatPostDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} de ${MESES[m - 1]} de ${y}`
}

// Normaliza para busca sem acento/caixa.
export const normalize = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function searchPosts(posts, query) {
  const q = normalize(query.trim())
  if (!q) return posts
  const terms = q.split(/\s+/)
  return posts.filter((p) => {
    const hay = normalize(`${p.title} ${p.excerpt} ${categoryLabel(p.category)}`)
    return terms.every((t) => hay.includes(t))
  })
}

// Posts relacionados: mesma categoria primeiro (mais recentes), completa com gerais.
export function relatedPosts(post, n = 3) {
  const same = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category)
  const others = blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category)
  return [...same, ...others].slice(0, n)
}

export function findPost(slug) {
  return blogPosts.find((p) => p.slug === slug) ?? null
}
