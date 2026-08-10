// Arquivo completo do blog (/blog/todos): TODOS os artigos com busca ao vivo,
// filtro por categoria e paginação numerada. A home editorial fica em /blog.
import { Fragment, useEffect, useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react'
import { blogPosts } from '../data/blog/posts'
import { searchPosts } from '../data/blog/utils'
import { paths } from '../data/links'
import { stagger } from '../lib/motion'
import { planejarCampanhas } from '../lib/ads'
import BlogPostCard from '../components/sections/BlogPostCard'
import BlogToolbar from '../components/sections/BlogToolbar'
import PageHeader from '../components/layout/PageHeader'
import AdSlot from '../components/ads/AdSlot'

const PAGE_SIZE = 12

// Depois de quantos cards o anúncio entra na grade (meio da página).
const POSICAO_NA_GRADE = 6

// Números de página com reticências: 1 … 4 [5] 6 … 13 (máx. 7 itens).
function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const wanted = [1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total)
  const sorted = [...new Set(wanted)].sort((a, b) => a - b)
  const out = []
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0) {
      const gap = sorted[i] - sorted[i - 1]
      if (gap === 2) out.push(sorted[i] - 1)
      else if (gap > 2) out.push('…')
    }
    out.push(sorted[i])
  }
  return out
}

export default function BlogArquivoPage() {
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('categoria') || ''
  const query = params.get('busca') || ''
  const gridTopRef = useRef(null)

  useEffect(() => {
    document.title = 'Todos os artigos · Blog Zênite Tech'
    return () => {
      document.title = 'Zênite Tech'
    }
  }, [])

  // Mudar filtro/busca sempre volta para a página 1.
  const updateParams = (next) => {
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(next)) {
      if (v) p.set(k, v)
      else p.delete(k)
    }
    p.delete('pagina')
    setParams(p, { replace: true })
  }

  const filtered = useMemo(() => {
    let list = blogPosts
    if (activeCategory) list = list.filter((p) => p.category === activeCategory)
    if (query) list = searchPosts(list, query)
    return list
  }, [activeCategory, query])

  // Anúncios direcionados pela categoria em uso no filtro (sem filtro = rotação).
  const campanhas = useMemo(
    () => planejarCampanhas({ categoria: activeCategory, slots: ['arquivo-grade', 'arquivo-rodape'] }),
    [activeCategory]
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const page = Math.min(Math.max(parseInt(params.get('pagina'), 10) || 1, 1), totalPages)
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const goToPage = (p) => {
    const next = new URLSearchParams(params)
    if (p <= 1) next.delete('pagina')
    else next.set('pagina', String(p))
    setParams(next, { replace: true })
    // Rola para o início dos resultados (o ScrollToTop global só reage a troca de rota).
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Todos os artigos"
        description={`${blogPosts.length} artigos sobre segurança, atendimento, gestão e tecnologia — busque por tema ou filtre por categoria.`}
        breadcrumb="Todos os artigos"
      />

      {/* Barra única: busca ao vivo + categorias */}
      <section className="border-b border-hairline bg-surface-soft px-4 pb-8 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <BlogToolbar
            live
            query={query}
            category={activeCategory}
            onQueryChange={(v) => updateParams({ busca: v })}
            onCategory={(id) => updateParams({ categoria: id })}
          />
          <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
            {filtered.length === blogPosts.length
              ? `${blogPosts.length} artigos publicados`
              : `${filtered.length} ${filtered.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}`}
          </p>
        </div>
      </section>

      {/* Grade + paginação */}
      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div ref={gridTopRef} className="mx-auto max-w-6xl scroll-mt-28">
          {shown.length > 0 ? (
            /* key remonta a grade a cada página/filtro — initial/animate garante que
               os cards novos sempre animem para o estado visível. */
            <motion.div
              key={`${activeCategory}|${query}|${page}`}
              initial="hidden"
              animate="visible"
              variants={stagger(0.05)}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              {shown.map((p, i) => (
                <Fragment key={p.slug}>
                  {i === POSICAO_NA_GRADE && (
                    <AdSlot
                      slot="arquivo-grade"
                      categoria={activeCategory}
                      campanha={campanhas['arquivo-grade']}
                      className="self-start"
                    />
                  )}
                  <BlogPostCard post={p} />
                </Fragment>
              ))}
            </motion.div>
          ) : (
            <div className="mx-auto max-w-md py-16 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <SearchX className="h-7 w-7" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-[var(--color-ink)]">Nenhum artigo encontrado</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Tente outros termos ou navegue por todas as categorias.
              </p>
              <button
                type="button"
                onClick={() => updateParams({ busca: '', categoria: '' })}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Limpar filtros
              </button>
            </div>
          )}

          {shown.length > 0 && (
            <AdSlot
              slot="arquivo-rodape"
              categoria={activeCategory}
              campanha={campanhas['arquivo-rodape']}
              className="mx-auto mt-12"
            />
          )}

          {totalPages > 1 && shown.length > 0 && (
            <nav aria-label="Paginação de artigos" className="mt-12 flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                  aria-label="Página anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand-700 shadow-[var(--shadow-soft)] transition-colors hover:border-brand-300 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {pageList(page, totalPages).map((p, i) =>
                  p === '…' ? (
                    <span key={`gap-${i}`} className="px-1.5 text-sm text-[var(--color-ink-muted)]">
                      …
                    </span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goToPage(p)}
                      aria-label={`Página ${p}`}
                      aria-current={p === page ? 'page' : undefined}
                      className={`inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-colors ${
                        p === page
                          ? 'bg-brand-700 text-white shadow-[var(--shadow-soft)]'
                          : 'border border-hairline bg-white text-[var(--color-ink-soft)] hover:border-brand-300 hover:text-brand-700'
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}
                <button
                  type="button"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Próxima página"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand-700 shadow-[var(--shadow-soft)] transition-colors hover:border-brand-300 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs text-[var(--color-ink-muted)]">
                Página {page} de {totalPages}
              </p>
            </nav>
          )}

          <div className="mt-10 text-center">
            <Link
              to={paths.blog}
              className="text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
            >
              ← Voltar aos destaques do blog
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
