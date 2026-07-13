import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { differentials } from '../../data/content'
import { paths } from '../../data/links'
import { fadeUp, stagger, reveal } from '../../lib/motion'
import { Dots } from '../ui/Decor'

export default function Differentials() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32">
      <div className="pointer-events-none absolute right-8 top-16 hidden lg:block" aria-hidden="true"><Dots /></div>
      <motion.div
        {...reveal}
        variants={stagger(0.08)}
        className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 lg:gap-16"
      >
        {/* Coluna editorial */}
        <motion.div variants={fadeUp} className="lg:sticky lg:top-28">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Diferenciais
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.1] text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
            Um parceiro de tecnologia, <span className="text-gradient">não mais um fornecedor.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--color-ink-muted)]">
            A gente não entrega uma caixa e some. Acompanhamos a sua operação de perto, do
            primeiro contato ao suporte do dia a dia.
          </p>
          <span className="mt-8 block h-[3px] w-16 bg-accent-400" aria-hidden="true" />
          <Link
            to={paths.quemSomos}
            className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-brand-700 transition-all hover:gap-3"
          >
            Conheça a Zênite
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Lista de diferenciais (linhas numeradas com divisórias) */}
        <motion.div
          variants={fadeUp}
          className="divide-y divide-hairline overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-soft)]"
        >
          {differentials.map((d, i) => {
            const Icon = d.icon
            return (
              <div key={d.title} className="group flex items-start gap-4 p-6 transition-colors hover:bg-brand-50/60 sm:gap-5 sm:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-white transition-colors duration-300 group-hover:bg-accent-400 group-hover:text-brand-900">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-[var(--color-ink)]">{d.title}</h3>
                    <span className="font-display text-sm font-bold text-brand-200">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{d.text}</p>
                </div>
              </div>
            )
          })}
        </motion.div>
      </motion.div>
    </section>
  )
}
