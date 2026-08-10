// Curadoria EDITORIAL da home do blog (/blog).
// A home não lista tudo: destaca pouco e bem. Editar aqui = mudar a vitrine.
import { blogPosts } from './posts.js'

// "Em alta" — escolhas editoriais (títulos de apelo amplo, um por tema).
// Se um slug sair do ar ou já estiver em outra seção, o preenchimento
// completa com os mais recentes ainda não exibidos.
export const trendingSlugs = [
  'seguranca-que-gera-dados-como-cameras-com-ia-transformam-vigilancia-em-gestao',
  'chatbot-para-whatsapp-como-essa-ferramenta-pode-transformar-seu-atendimento',
  'do-cartao-ao-reconhecimento-facial-a-evolucao-do-ponto-eletronico-nas-empresas-m',
  'condominio-nao-e-predio-e-um-ecossistema-em-funcionamento-24-horas-por-dia',
  'escola-segura-os-5-pilares-da-gestao-educacional-moderna',
  'academias-conectadas-o-futuro-da-gestao-inteligente-do-ambiente-fitness',
]

// Seções temáticas da home — poucas, com título que desperta curiosidade.
export const editorialSections = [
  {
    category: 'escolas-educacao',
    title: 'Escolas mais seguras, famílias tranquilas',
    tagline: 'Do portão à sala de aula: tecnologia a favor da gestão escolar.',
  },
  {
    category: 'condominios',
    title: 'A vida no condomínio inteligente',
    tagline: 'Portaria, acesso e comunicação funcionando 24h — sem fricção.',
  },
  {
    category: 'atendimento-ia',
    title: 'Atendimento que trabalha por você',
    tagline: 'IA, WhatsApp e telefonia em nuvem para nunca perder um cliente.',
  },
]

/**
 * Monta a vitrine da home SEM repetir post entre seções.
 * Ordem de preenchimento: destaque → recentes → em alta → seções temáticas.
 */
export function buildEditorial({ recentCount = 3, trendingCount = 4, perSection = 3 } = {}) {
  const used = new Set()
  const take = (list, n) => {
    const out = []
    for (const p of list) {
      if (out.length === n) break
      if (!used.has(p.slug)) {
        out.push(p)
        used.add(p.slug)
      }
    }
    return out
  }

  const featured = take(blogPosts, 1)[0]
  const recent = take(blogPosts, recentCount)

  const picks = trendingSlugs
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter(Boolean)
  const trending = take([...picks, ...blogPosts], trendingCount)

  const sections = editorialSections.map((s) => ({
    ...s,
    posts: take(blogPosts.filter((p) => p.category === s.category), perSection),
  }))

  return { featured, recent, trending, sections }
}
