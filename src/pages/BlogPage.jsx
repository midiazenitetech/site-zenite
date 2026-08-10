// Home EDITORIAL do blog (/blog): sem hero institucional — abre direto no post em
// destaque e segmenta o restante em poucas seções curadas ("Recentes", "Em alta",
// temáticas). A listagem completa, com paginação e filtros ao vivo, vive em
// /blog/todos (BlogArquivoPage); a barra daqui só ENCAMINHA para lá.
import { Fragment, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, Newspaper } from 'lucide-react'
import { blogPosts } from '../data/blog/posts'
import { buildEditorial } from '../data/blog/editorial'
import { blogPostPath, categoryLabel } from '../data/blog/utils'
import { paths, contato } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import { planejarCampanhas } from '../lib/ads'
import BlogPostCard, { CategoryBadge, PostMeta } from '../components/sections/BlogPostCard'
import BlogToolbar from '../components/sections/BlogToolbar'
import AdSlot from '../components/ads/AdSlot'

const MotionLink = motion.create(Link)

// Vitrine montada uma única vez (dados estáticos, sem repetição entre seções).
const { featured, recent, trending, sections } = buildEditorial()

// Anúncios da vitrine: campanhas distintas em cada faixa (dados estáticos → uma vez).
const campanhasDaVitrine = planejarCampanhas({ slots: ['blog-topo', 'blog-meio'] })

// Destaque: post mais recente em card split — é a abertura da página.
function FeaturedPost({ post }) {
  return (
    <MotionLink
      to={blogPostPath(post.slug)}
      variants={fadeUp}
      className="group grid overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-card)] lg:grid-cols-[1.15fr_1fr]"
    >
      <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[21rem]">
        <img
          src={post.cover}
          alt={post.coverAlt || post.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand-700 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
          Em destaque
        </span>
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
        <CategoryBadge id={post.category} />
        <h1 className="text-2xl font-bold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-brand-600 sm:text-3xl">
          {post.title}
        </h1>
        <p className="text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{post.excerpt}</p>
        <PostMeta post={post} />
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          Ler artigo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </MotionLink>
  )
}

// Cabeçalho padrão das seções da vitrine: eyebrow + título + link "Ver tudo".
function SectionHeader({ eyebrow, title, tagline, allTo, icon: Icon }) {
  return (
    <motion.div variants={fadeUp} className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
          {Icon && <Icon className="h-4 w-4" />}
          {eyebrow}
        </span>
        <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">{title}</h2>
        {tagline && <p className="mt-2 text-[15px] text-[var(--color-ink-muted)]">{tagline}</p>}
      </div>
      {allTo && (
        <Link
          to={allTo}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
        >
          Ver tudo
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </motion.div>
  )
}

// "Em alta": lista ranqueada (01–04) — formato diferente da grade para dar ritmo.
function TrendingRow({ post, rank }) {
  return (
    <MotionLink
      to={blogPostPath(post.slug)}
      variants={scaleIn}
      className="group flex items-center gap-4 rounded-2xl border border-hairline bg-white p-4 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
    >
      <span
        aria-hidden="true"
        className="w-10 shrink-0 text-center font-[var(--font-display)] text-3xl font-bold text-brand-200 transition-colors group-hover:text-accent-400"
      >
        {String(rank).padStart(2, '0')}
      </span>
      <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl">
        <img
          src={post.cover}
          alt={post.coverAlt || post.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
      </div>
      <div className="min-w-0">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-brand-600">
          {post.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[var(--color-ink-muted)]">
          {categoryLabel(post.category)} · {post.readingMinutes} min
        </p>
      </div>
    </MotionLink>
  )
}

export default function BlogPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Blog · Zênite Tech'
    return () => {
      document.title = 'Zênite Tech'
    }
  }, [])

  return (
    <>
      {/* Abertura: barra única (busca + categorias + ver todos) e o destaque direto */}
      <section className="bg-aurora relative overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pt-32">
        <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto max-w-6xl"
        >
          <motion.div variants={fadeUp}>
            <BlogToolbar
              onSubmit={(q) => q.trim() && navigate(`${paths.blogTodos}?busca=${encodeURIComponent(q.trim())}`)}
              onCategory={(id) => navigate(id ? `${paths.blogTodos}?categoria=${id}` : paths.blogTodos)}
            />
          </motion.div>
          <div className="mt-6">
            <FeaturedPost post={featured} />
          </div>
        </motion.div>
      </section>

      {/* Recentes */}
      <section className="px-4 py-12 sm:px-6 lg:py-14">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Acabou de sair"
            title="Recentes"
            allTo={paths.blogTodos}
            icon={Newspaper}
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {recent.map((p) => (
              <BlogPostCard key={p.slug} post={p} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Publicidade — faixa entre as duas primeiras seções */}
      <section className="px-4 pt-2 pb-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <AdSlot slot="blog-topo" campanha={campanhasDaVitrine['blog-topo']} className="mx-auto" />
        </div>
      </section>

      {/* Em alta — lista ranqueada */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-12 sm:px-6 lg:py-14">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Em alta"
            title="Os assuntos que mais dão conversa"
            icon={Flame}
          />
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {trending.map((p, i) => (
              <TrendingRow key={p.slug} post={p} rank={i + 1} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Seções temáticas curadas (alternam fundo claro/suave).
          Depois da primeira entra o billboard, para o anúncio não abrir a área. */}
      {sections.map((s, i) => (
        <Fragment key={s.category}>
        {i === 1 && (
          <section className="px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-6xl">
              <AdSlot slot="blog-meio" campanha={campanhasDaVitrine['blog-meio']} className="mx-auto" />
            </div>
          </section>
        )}
        <section
          className={`px-4 py-12 sm:px-6 lg:py-14 ${i % 2 === 1 ? 'border-y border-hairline bg-surface-soft' : ''}`}
        >
          <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
            <SectionHeader
              eyebrow={categoryLabel(s.category)}
              title={s.title}
              tagline={s.tagline}
              allTo={`${paths.blogTodos}?categoria=${s.category}`}
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {s.posts.map((p) => (
                <BlogPostCard key={p.slug} post={p} />
              ))}
            </div>
          </motion.div>
        </section>
        </Fragment>
      ))}

      {/* Convite para o acervo completo */}
      <section className="px-4 py-12 sm:px-6">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-hairline bg-white px-6 py-8 text-center shadow-[var(--shadow-soft)] sm:flex-row sm:px-10 sm:text-left"
          >
            <div>
              <h2 className="text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                Quer se aprofundar? São {blogPosts.length} artigos no acervo.
              </h2>
              <p className="mt-1.5 text-[15px] text-[var(--color-ink-muted)]">
                Busque por tema, filtre por categoria e navegue com calma.
              </p>
            </div>
            <Link
              to={paths.blogTodos}
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-all hover:bg-brand-800 hover:shadow-[var(--shadow-glow)]"
            >
              Explorar todos os artigos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 pt-4 sm:px-6">
        <motion.div
          {...reveal}
          variants={stagger(0.1)}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-brand-700 px-6 py-14 text-center shadow-[var(--shadow-glow)] sm:px-12"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" aria-hidden="true" />
          <motion.h2 variants={fadeUp} className="relative text-3xl font-bold text-white sm:text-4xl">
            Quer ver essas ideias na sua operação?
          </motion.h2>
          <motion.p variants={fadeUp} className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Fale com um especialista e descubra como aplicar essas soluções no seu negócio.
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
              href={contato.whatsapp}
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
