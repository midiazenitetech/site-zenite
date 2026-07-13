import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { fadeUp, stagger } from '../../lib/motion'
import { paths } from '../../data/links'

// Cabeçalho padrão das páginas internas: aurora + grid + eyebrow + título + subtítulo.
export default function PageHeader({ eyebrow, title, description, breadcrumb }) {
  return (
    <section className="bg-aurora relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-40">
      <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6"
      >
        <motion.nav
          variants={fadeUp}
          aria-label="Trilha de navegação"
          className="flex items-center gap-1.5 text-sm text-[var(--color-ink-muted)]"
        >
          <Link to={paths.home} className="hover:text-brand-700">
            Início
          </Link>
          <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
          <span className="font-medium text-brand-700">{breadcrumb ?? title}</span>
        </motion.nav>

        {eyebrow && (
          <motion.span
            variants={fadeUp}
            className="mt-6 block text-sm font-semibold uppercase tracking-[0.18em] text-brand-600"
          >
            {eyebrow}
          </motion.span>
        )}

        <motion.h1
          variants={fadeUp}
          className="mt-3 max-w-3xl text-4xl font-bold leading-[1.08] text-[var(--color-ink)] sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-muted)]"
          >
            {description}
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}
