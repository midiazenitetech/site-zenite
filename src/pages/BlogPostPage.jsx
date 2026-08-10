import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronRight, Clock, Link2 } from 'lucide-react'
import { blogPostPath, categoryLabel, findPost, formatPostDate, relatedPosts } from '../data/blog/utils'
import { paths, whatsappComTexto } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import { planejarAnunciosNoArtigo, planejarCampanhas } from '../lib/ads'
import AdSlot from '../components/ads/AdSlot'
import AdRail from '../components/ads/AdRail'

const MotionLink = motion.create(Link)

// Largura do conjunto "coluna de texto + trilho de anúncios" (768 + 48 + 300).
// Cabeçalho e capa usam o mesmo container para ficarem alinhados à coluna.
const SHELL = 'mx-auto w-full xl:max-w-[70rem]'

// Ordem de prioridade das posições: quem vem primeiro fica com a campanha mais
// relevante para o artigo. As posições do corpo vêm antes da lateral porque
// aparecem em qualquer tela — a lateral só existe no desktop grande.
const SLOTS_DO_POST = [
  'post-corpo-a',
  'post-lateral-fixo',
  'post-corpo-b',
  'post-topo',
  'post-corpo-c',
  'post-lateral-topo',
  'post-fim',
]

// Conteúdo dos artigos: um JSON por post, carregado sob demanda (code-splitting).
const contentModules = import.meta.glob('../data/blog/content/*.json')

/* ---------- Renderização dos blocos do artigo ---------- */

// Estilos inline do conteúdo migrado (links, negrito) via seletores arbitrários.
const richText =
  '[&_a]:font-semibold [&_a]:text-brand-600 [&_a]:underline [&_a]:decoration-accent-400 [&_a]:underline-offset-2 hover:[&_a]:text-brand-700 [&_strong]:font-semibold [&_strong]:text-[var(--color-ink)] [&_u]:no-underline'

const HEADING_STYLES = {
  2: 'mt-10 text-2xl font-bold leading-snug text-[var(--color-ink)] sm:text-3xl',
  3: 'mt-8 text-xl font-bold leading-snug text-[var(--color-ink)] sm:text-2xl',
  4: 'mt-6 text-lg font-bold leading-snug text-[var(--color-ink)]',
}

function Block({ block }) {
  switch (block.type) {
    case 'heading': {
      const Tag = `h${block.level}`
      // Remove <strong> redundante (o heading já é bold)
      const html = block.html.replace(/<\/?strong>/g, '')
      return <Tag className={HEADING_STYLES[block.level]} dangerouslySetInnerHTML={{ __html: html }} />
    }
    case 'paragraph':
      return (
        <p
          className={`mt-5 text-[17px] leading-relaxed text-[var(--color-ink-muted)] ${richText}`}
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      )
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag
          className={`mt-5 space-y-2.5 pl-6 text-[17px] leading-relaxed text-[var(--color-ink-muted)] ${
            block.ordered ? 'list-decimal marker:font-semibold marker:text-brand-600' : 'list-disc marker:text-accent-500'
          } ${richText}`}
        >
          {block.items.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </Tag>
      )
    }
    case 'quote':
      return (
        <blockquote
          className={`mt-6 rounded-r-2xl border-l-4 border-accent-400 bg-brand-50 p-5 text-[17px] font-medium italic leading-relaxed text-[var(--color-ink-soft)] ${richText}`}
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      )
    case 'image':
      return (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-hairline shadow-[var(--shadow-soft)]">
          <img src={block.src} alt={block.alt} loading="lazy" className="w-full object-cover" />
        </figure>
      )
    default:
      return null
  }
}

function ArticleSkeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-hidden="true">
      {[...Array(7)].map((_, i) => (
        <div key={i} className={`rounded-xl bg-brand-50 ${i % 3 === 0 ? 'h-7 w-2/3' : 'h-4 w-full'}`} />
      ))}
    </div>
  )
}

/* ---------- Compartilhar (sem ícones de marca no lucide: rótulos de texto) ---------- */
function ShareRow({ post }) {
  const [copied, setCopied] = useState(false)
  const url = `${window.location.origin}${blogPostPath(post.slug)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard indisponível: ignora */
    }
  }

  const chip =
    'inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2 text-xs font-semibold text-[var(--color-ink-soft)] transition-colors hover:border-brand-300 hover:text-brand-700'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
        Compartilhar
      </span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${post.title} — ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={chip}
      >
        WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={chip}
      >
        LinkedIn
      </a>
      <button type="button" onClick={copy} className={chip}>
        {copied ? <Check className="h-3.5 w-3.5 text-accent-600" /> : <Link2 className="h-3.5 w-3.5" />}
        {copied ? 'Copiado!' : 'Copiar link'}
      </button>
    </div>
  )
}

function RelatedCard({ post }) {
  return (
    <MotionLink
      to={blogPostPath(post.slug)}
      variants={scaleIn}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={post.cover}
          alt={post.coverAlt || post.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <span className="text-xs font-semibold text-brand-600">{categoryLabel(post.category)}</span>
        <h3 className="flex-1 text-[15px] font-bold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-brand-600">
          {post.title}
        </h3>
        <span className="text-xs text-[var(--color-ink-muted)]">
          {formatPostDate(post.date)} · {post.readingMinutes} min
        </span>
      </div>
    </MotionLink>
  )
}

/* ---------- Página ---------- */
export default function BlogPostPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = findPost(slug)

  const [blocks, setBlocks] = useState(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    if (!post) return undefined
    let alive = true
    setBlocks(null)
    const loader = contentModules[`../data/blog/content/${post.slug}.json`]
    if (loader) {
      loader().then((mod) => {
        if (alive) setBlocks(mod.default?.blocks ?? mod.blocks ?? [])
      })
    } else {
      setBlocks([])
    }
    return () => {
      alive = false
    }
  }, [post])

  useEffect(() => {
    if (post) document.title = `${post.title} · Blog Zênite Tech`
    return () => {
      document.title = 'Zênite Tech'
    }
  }, [post])

  // Anúncios: onde entram no corpo do texto e qual campanha ocupa cada posição.
  const anunciosNoCorpo = useMemo(() => planejarAnunciosNoArtigo(blocks ?? []), [blocks])
  const campanhas = useMemo(() => planejarCampanhas({ post, slots: SLOTS_DO_POST }), [post])
  const anunciosPorBloco = useMemo(
    () => new Map(anunciosNoCorpo.map((a) => [a.indice, a.slot])),
    [anunciosNoCorpo]
  )

  // Links internos dentro do conteúdo migrado navegam via SPA; externos em nova aba.
  const onArticleClick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    // Anúncios têm navegação própria (<Link> do router): não interceptar aqui.
    if (a.closest('[data-anuncio]')) return
    const href = a.getAttribute('href') || ''
    if (href.startsWith('/')) {
      e.preventDefault()
      navigate(href)
    } else if (href.startsWith('http')) {
      e.preventDefault()
      window.open(href, '_blank', 'noopener,noreferrer')
    }
  }

  if (!post) {
    return (
      <section className="bg-aurora px-4 pb-20 pt-40 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-[var(--color-ink)]">Artigo não encontrado</h1>
        <p className="mt-3 text-[var(--color-ink-muted)]">
          O link pode ter mudado. Veja todos os artigos no nosso blog.
        </p>
        <Link
          to={paths.blog}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao blog
        </Link>
      </section>
    )
  }

  const related = relatedPosts(post, 3)

  return (
    <>
      {/* Barra de progresso de leitura (abaixo do navbar flutuante) */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-accent-400"
        aria-hidden="true"
      />

      {/* Cabeçalho do artigo */}
      <section className="bg-aurora relative overflow-hidden px-4 pt-32 pb-10 sm:px-6 sm:pt-36">
        <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          animate="visible"
          className={`relative z-10 max-w-3xl ${SHELL}`}
        >
          <div className="xl:max-w-3xl">
          <motion.nav
            variants={fadeUp}
            aria-label="Trilha de navegação"
            className="flex items-center gap-1.5 text-sm text-[var(--color-ink-muted)]"
          >
            <Link to={paths.home} className="hover:text-brand-700">
              Início
            </Link>
            <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
            <Link to={paths.blog} className="hover:text-brand-700">
              Blog
            </Link>
            <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
            <span className="font-medium text-brand-700">{categoryLabel(post.category)}</span>
          </motion.nav>

          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={`${paths.blogTodos}?categoria=${post.category}`}
              className="inline-flex rounded-full bg-brand-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
            >
              {categoryLabel(post.category)}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
              <CalendarDays className="h-3.5 w-3.5 text-brand-500" />
              {formatPostDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]">
              <Clock className="h-3.5 w-3.5 text-brand-500" />
              {post.readingMinutes} min de leitura
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-4 text-3xl font-bold leading-[1.15] text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem]"
          >
            {post.title}
          </motion.h1>

          {post.excerpt && (
            <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              {post.excerpt}
            </motion.p>
          )}
          </div>
        </motion.div>
      </section>

      {/* Capa */}
      <section className="px-4 sm:px-6">
        <div className={`max-w-4xl ${SHELL}`}>
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="-mt-2 overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)] xl:max-w-3xl"
          >
            <img src={post.cover} alt={post.coverAlt || post.title} className="aspect-[16/9] w-full object-cover" />
          </motion.figure>
        </div>
      </section>

      {/* Corpo do artigo + trilho lateral de anúncios (xl) */}
      <section className="px-4 py-12 sm:px-6 lg:py-16">
        <div
          className={`max-w-3xl xl:grid xl:grid-cols-[minmax(0,48rem)_300px] xl:gap-x-12 ${SHELL}`}
        >
          <div className="min-w-0">
            <AdSlot slot="post-topo" post={post} campanha={campanhas['post-topo']} className="mb-10" />

            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events */}
            <article onClick={onArticleClick}>
              {blocks === null ? (
                <ArticleSkeleton />
              ) : (
                blocks.map((b, i) => {
                  const slotAqui = anunciosPorBloco.get(i)
                  return (
                    <Fragment key={i}>
                      {slotAqui && (
                        <AdSlot
                          slot={slotAqui}
                          post={post}
                          campanha={campanhas[slotAqui]}
                          className="my-10"
                        />
                      )}
                      <Block block={b} />
                    </Fragment>
                  )
                })
              )}
            </article>

            <div className="mt-12 flex flex-col gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
              <ShareRow post={post} />
              <Link
                to={paths.blogTodos}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Todos os artigos
              </Link>
            </div>

            <AdSlot slot="post-fim" post={post} campanha={campanhas['post-fim']} className="mt-12" />
          </div>

          <AdRail post={post} campanhas={campanhas} />
        </div>
      </section>

      {/* Continue lendo */}
      {related.length > 0 && (
        <section className="border-t border-hairline bg-surface-soft px-4 py-14 sm:px-6 lg:py-16">
          <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
            <motion.div variants={fadeUp} className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">Continue lendo</h2>
              <Link
                to={paths.blogTodos}
                className="hidden items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 sm:inline-flex"
              >
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <RelatedCard key={p.slug} post={p} />
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div
          {...reveal}
          variants={stagger(0.1)}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-brand-700 px-6 py-14 text-center shadow-[var(--shadow-glow)] sm:px-12"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" aria-hidden="true" />
          <motion.h2 variants={fadeUp} className="relative text-3xl font-bold text-white sm:text-4xl">
            Gostou do conteúdo? Leve para a prática.
          </motion.h2>
          <motion.p variants={fadeUp} className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Nossa equipe desenha a solução certa para o seu segmento — do diagnóstico ao go-live.
          </motion.p>
          <motion.div variants={fadeUp} className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={paths.faleConosco}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Fale com um especialista
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappComTexto(`Olá! Li o artigo "${post.title}" no blog e quero saber mais sobre as soluções da Zênite Tech.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
