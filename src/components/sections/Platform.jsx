import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { platformBenefits } from '../../data/content'
import { paths } from '../../data/links'
import { fadeUp, stagger, reveal } from '../../lib/motion'

export default function Platform() {
  return (
    <section className="border-y border-hairline bg-surface-soft px-4 py-20 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
        {/* Cabeçalho: texto à esquerda, CTA à direita (desktop) */}
        <motion.div variants={fadeUp} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
              Várias soluções. Apenas um ecossistema.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Em vez de contratar vários fornecedores desconectados, você tem tudo em um só lugar:
              soluções que conversam entre si, com um único ponto de contato e suporte.
            </p>
          </div>
          <Link
            to={paths.solucoes}
            className="group hidden shrink-0 items-center gap-2 rounded-xl bg-grape-500 px-6 py-3 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600 md:inline-flex"
          >
            Conhecer a plataforma
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Linha de 3 colunas: ilustração + título + texto */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {platformBenefits.map((b) => (
            <motion.div key={b.title} variants={fadeUp}>
              <div className="aspect-video overflow-hidden rounded-2xl border border-hairline bg-white shadow-[var(--shadow-soft)]">
                <img
                  src={b.image}
                  alt={b.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-lg font-bold text-[var(--color-ink)]">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{b.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: CTA depois da listagem */}
        <motion.div variants={fadeUp} className="mt-10 md:hidden">
          <Link
            to={paths.solucoes}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grape-500 px-6 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600"
          >
            Conhecer a plataforma
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
