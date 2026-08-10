// Gera public/sitemap.xml e public/robots.txt a partir dos dados reais do site.
//
// Roda sozinho antes de todo build (script `prebuild` no package.json), então o
// sitemap nunca fica desatualizado quando entra um post ou uma solução nova.
//
// Manualmente: `npm run sitemap`

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

import { solutions, segments } from '../src/data/content.js'
import { blogPosts } from '../src/data/blog/posts.js'

const SITE = 'https://www.zenite.tech'
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const HOJE = new Date().toISOString().slice(0, 10)

// prioridade: 1.0 home · 0.9 páginas comerciais · 0.7 institucionais · 0.6 posts
const rotas = [
  { url: '/', prioridade: '1.0', frequencia: 'weekly' },
  { url: '/solucoes', prioridade: '0.9', frequencia: 'monthly' },
  { url: '/segmentos', prioridade: '0.9', frequencia: 'monthly' },
  { url: '/produtos', prioridade: '0.8', frequencia: 'monthly' },
  { url: '/quem-somos', prioridade: '0.7', frequencia: 'yearly' },
  { url: '/fale-conosco', prioridade: '0.8', frequencia: 'yearly' },
  { url: '/trabalhe-conosco', prioridade: '0.5', frequencia: 'yearly' },
  { url: '/blog', prioridade: '0.9', frequencia: 'daily' },
  { url: '/blog/todos', prioridade: '0.7', frequencia: 'daily' },
  ...solutions.map((s) => ({ url: `/solucoes/${s.id}`, prioridade: '0.9', frequencia: 'monthly' })),
  ...segments.map((s) => ({ url: `/segmentos/${s.id}`, prioridade: '0.8', frequencia: 'monthly' })),
  // Data real de publicação do post: ajuda o Google a priorizar o que é novo.
  ...blogPosts.map((p) => ({
    url: `/blog/${p.slug}`,
    prioridade: '0.6',
    frequencia: 'monthly',
    data: p.date,
  })),
]

const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rotas
  .map(
    (r) => `  <url>
    <loc>${escapar(SITE + r.url)}</loc>
    <lastmod>${r.data || HOJE}</lastmod>
    <changefreq>${r.frequencia}</changefreq>
    <priority>${r.prioridade}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`

const robots = `# robots.txt — Zênite Tech
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`

writeFileSync(join(RAIZ, 'public/sitemap.xml'), sitemap, 'utf8')
writeFileSync(join(RAIZ, 'public/robots.txt'), robots, 'utf8')

console.log(`sitemap.xml: ${rotas.length} URLs (${blogPosts.length} posts) · robots.txt gerado`)
