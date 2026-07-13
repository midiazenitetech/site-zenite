import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { writtenTestimonials, clients } from '../../data/content'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'

// Logos reais dos clientes (quando existem no acervo) no lugar das iniciais.
const logoByName = Object.fromEntries(clients.map((c) => [c.name, c.logo]))

function initials(name) {
  return name
    .replace(/^(Dra?\.?|Dr\.?)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function QuoteCard({ t }) {
  const logo = logoByName[t.name]
  return (
    <motion.figure
      variants={scaleIn}
      className="flex h-full flex-col rounded-3xl border border-hairline bg-white p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-card)]"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-6xl leading-none text-brand-200" aria-hidden="true">
          &ldquo;
        </span>
        <div className="flex gap-0.5">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-accent-500 text-accent-500" />
          ))}
        </div>
      </div>
      <blockquote className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
        {logo ? (
          <img
            src={logo}
            alt={t.name}
            loading="lazy"
            className="h-11 w-11 rounded-full bg-white object-cover ring-2 ring-accent-400/40"
          />
        ) : (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
            {initials(t.name)}
          </span>
        )}
        <span>
          <span className="block font-bold text-[var(--color-ink)]">{t.name}</span>
          <span className="block text-xs text-[var(--color-ink-muted)]">{t.role}</span>
        </span>
      </figcaption>
    </motion.figure>
  )
}

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="border-y border-hairline bg-surface-soft px-4 py-24 sm:px-6 lg:py-32"
    >
      <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Depoimentos
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
            Quem usa, recomenda.
          </h2>
          <p className="mt-4 text-lg text-[var(--color-ink-muted)]">
            Clientes reais de diferentes segmentos contam como a tecnologia da Zênite transformou
            o dia a dia das suas operações.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {writtenTestimonials.map((t) => (
            <QuoteCard key={t.name} t={t} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
