import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { differentials } from '../../data/content'
import { paths } from '../../data/links'
import { fadeUp, stagger, reveal } from '../../lib/motion'

const imagem = '/assets/diferenciais/aperto-de-mao-corporativo.webp'

// Cantos em "L" que emolduram a foto (acento gráfico da marca, em ciano).
function CornerMarks() {
  const base = 'pointer-events-none absolute h-9 w-9 border-accent-400'
  return (
    <div aria-hidden="true">
      <span className={`${base} left-5 top-5 rounded-tl-lg border-l-2 border-t-2`} />
      <span className={`${base} right-5 top-5 rounded-tr-lg border-r-2 border-t-2`} />
      <span className={`${base} bottom-5 left-5 rounded-bl-lg border-b-2 border-l-2`} />
      <span className={`${base} bottom-5 right-5 rounded-br-lg border-b-2 border-r-2`} />
    </div>
  )
}

export default function Differentials() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          className="grid overflow-hidden rounded-3xl border border-hairline bg-surface-soft shadow-[var(--shadow-card)] lg:grid-cols-2"
        >
          {/* Imagem de destaque */}
          <div className="relative min-h-[18rem] lg:min-h-full">
            <img
              src={imagem}
              alt="Aperto de mãos entre parceiros de negócio"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <CornerMarks />
          </div>

          {/* Conteúdo */}
          <div className="p-8 sm:p-10 lg:p-12">
            <h2 className="text-balance text-3xl font-bold leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
              Um parceiro de tecnologia, não mais um fornecedor.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              A gente <strong className="font-semibold text-[var(--color-ink-soft)]">não entrega
              uma caixa e some</strong>. Acompanhamos a sua operação de perto, do primeiro contato
              ao suporte do dia a dia.
            </p>

            <ul className="mt-8 space-y-5">
              {differentials.map((d) => {
                const Icon = d.icon
                return (
                  <li key={d.title} className="flex gap-3.5">
                    <span className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <p className="text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                      <strong className="font-bold text-[var(--color-ink)]">{d.title}.</strong>{' '}
                      {d.text}
                    </p>
                  </li>
                )
              })}
            </ul>

            <Link
              to={paths.quemSomos}
              className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Conheça a Zênite
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
