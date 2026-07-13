import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { paths } from '../data/links'
import { fadeUp, stagger } from '../lib/motion'

export default function NotFoundPage() {
  return (
    <section className="bg-aurora relative flex min-h-[70vh] items-center overflow-hidden px-4 py-32 sm:px-6">
      <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-xl text-center"
      >
        <motion.p variants={fadeUp} className="text-7xl font-bold text-gradient sm:text-8xl">
          404
        </motion.p>
        <motion.h1 variants={fadeUp} className="mt-4 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
          Página não encontrada
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-[var(--color-ink-muted)]">
          O endereço que você tentou acessar não existe ou foi movido. Vamos te levar de volta.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={paths.home}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-soft)] transition-colors hover:bg-brand-700"
          >
            <Home className="h-5 w-5" />
            Voltar ao início
          </Link>
          <Link
            to={paths.solucoes}
            className="glass inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-brand-700"
          >
            <ArrowLeft className="h-5 w-5" />
            Ver soluções
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
