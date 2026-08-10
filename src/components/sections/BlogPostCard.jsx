// Blocos de UI do blog compartilhados entre a home editorial (/blog),
// o arquivo completo (/blog/todos) e a página do artigo.
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Clock } from 'lucide-react'
import { blogPostPath, categoryLabel, formatPostDate } from '../../data/blog/utils'
import { scaleIn } from '../../lib/motion'

const MotionLink = motion.create(Link)

export function PostMeta({ post, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--color-ink-muted)] ${className}`}>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-3.5 w-3.5 text-brand-500" />
        {formatPostDate(post.date)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5 text-brand-500" />
        {post.readingMinutes} min de leitura
      </span>
    </div>
  )
}

// O display fica por conta do chamador (default inline-flex): manter `inline-flex`
// na base anularia um `hidden` passado via className (mesma especificidade no CSS).
export function CategoryBadge({ id, className = 'inline-flex' }) {
  return (
    <span className={`w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ${className}`}>
      {categoryLabel(id)}
    </span>
  )
}

// Card de artigo. Mobile: linha horizontal compacta — imagem 5:4 à esquerda e SÓ o
// título à direita (até 4 linhas, cortado com reticências, sem passar da altura da
// imagem). Desktop (sm+): card vertical completo (capa, categoria, resumo, meta).
export default function BlogPostCard({ post }) {
  return (
    <MotionLink
      to={blogPostPath(post.slug)}
      variants={scaleIn}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-hairline bg-white p-3 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)] sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-3xl sm:p-0"
    >
      <div className="relative aspect-[5/4] w-[38%] shrink-0 overflow-hidden rounded-xl sm:aspect-[16/10] sm:w-full sm:rounded-none">
        <img
          src={post.cover}
          alt={post.coverAlt || post.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col sm:gap-3 sm:p-6">
        <CategoryBadge id={post.category} className="hidden sm:inline-flex" />
        <h3 className="line-clamp-4 text-[15px] font-bold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-brand-600 sm:line-clamp-none sm:text-lg">
          {post.title}
        </h3>
        <p className="hidden flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:line-clamp-3">
          {post.excerpt}
        </p>
        <div className="hidden items-center justify-between border-t border-hairline pt-4 sm:flex">
          <PostMeta post={post} />
          <ArrowUpRight className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </MotionLink>
  )
}
