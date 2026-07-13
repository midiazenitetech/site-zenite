import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Headset, ShieldCheck, Zap } from 'lucide-react'
import { allSolutions } from '../data/content'
import { solutionLink } from '../data/solutionDetails'
import { paths, contato } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import PageHeader from '../components/layout/PageHeader'

const MotionLink = motion.create(Link)

const differentials = [
  { icon: Headset, title: 'Suporte humano', text: 'Time próximo que atende rápido e acompanha toda a implantação.' },
  { icon: ShieldCheck, title: 'Confiabilidade', text: '99,9% de disponibilidade e segurança em cada entrega.' },
  { icon: Zap, title: 'Implantação ágil', text: 'Do diagnóstico ao go-live sem travar a sua operação.' },
]

function SolutionCard({ s }) {
  const Icon = s.icon
  return (
    <MotionLink
      to={solutionLink(s)}
      variants={scaleIn}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex flex-col rounded-3xl border border-hairline bg-white p-6 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h3 className="text-lg font-bold leading-tight text-[var(--color-ink)]">{s.name}</h3>
          <p className="text-sm font-medium text-[var(--color-ink-soft)]">{s.title}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
        {s.description}
      </p>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {s.tags.map((t) => (
            <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              {t}
            </span>
          ))}
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </MotionLink>
  )
}

export default function SolucoesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Soluções"
        title="Um portfólio completo para a sua empresa"
        description="Comunicação, segurança, gestão e mobilidade em soluções integradas, com tecnologia de ponta e suporte especializado do começo ao fim."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.06)} className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allSolutions.map((s) => (
              <SolutionCard key={s.id} s={s} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Diferenciais */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
              Por que escolher a Zênite
            </h2>
            <p className="mt-4 text-lg text-[var(--color-ink-muted)]">
              Mais do que fornecer tecnologia, somos parceiros na operação do seu negócio.
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {differentials.map((d) => {
              const Icon = d.icon
              return (
                <motion.div
                  key={d.title}
                  variants={fadeUp}
                  className="rounded-3xl border border-hairline bg-white p-7 shadow-[var(--shadow-soft)]"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[var(--color-ink)]">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{d.text}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6">
        <motion.div
          {...reveal}
          variants={stagger(0.1)}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-brand-700 px-6 py-14 text-center shadow-[var(--shadow-glow)] sm:px-12"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" aria-hidden="true" />
          <motion.h2 variants={fadeUp} className="relative text-3xl font-bold text-white sm:text-4xl">
            Não sabe qual solução é a ideal?
          </motion.h2>
          <motion.p variants={fadeUp} className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Fale com um especialista e desenhamos a combinação certa para o seu segmento.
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
