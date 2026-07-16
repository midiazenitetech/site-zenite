import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { segments } from '../../data/content'
import { paths } from '../../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'

const MotionLink = motion.create(Link)

function SegmentCard({ seg }) {
  const Icon = seg.icon
  return (
    <MotionLink
      to={`${paths.segmentos}#${seg.id}`}
      variants={scaleIn}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-all hover:border-brand-200 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    >
      {seg.image ? (
        <div className="relative h-40 overflow-hidden">
          <img
            src={seg.image}
            alt={seg.label}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-brand-900/45 transition-colors duration-300 group-hover:bg-brand-900/30" aria-hidden="true" />
          <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-brand-700 shadow transition-colors duration-300 group-hover:bg-brand-700 group-hover:text-white">
            <Icon className="h-5 w-5" />
          </span>
        </div>
      ) : (
        <div className="relative flex h-40 items-center justify-center overflow-hidden bg-brand-700">
          <span
            className="pointer-events-none absolute -left-8 -bottom-8 h-28 w-28 rounded-full bg-accent-500/30 blur-2xl"
            aria-hidden="true"
          />
          <Icon className="h-14 w-14 text-white/90" strokeWidth={1.5} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-[var(--color-ink)]">{seg.label}</h3>
          <ArrowUpRight className="h-5 w-5 text-brand-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
          {seg.description}
        </p>
      </div>
    </MotionLink>
  )
}

export default function Segments() {
  return (
    <section id="segmentos" className="border-y border-hairline bg-surface-soft px-4 py-20 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
              A tecnologia fala a língua do seu setor.
            </h2>
            <p className="mt-4 text-lg text-[var(--color-ink-muted)]">
              Soluções adaptadas à realidade de cada operação — com quem conhece o dia a dia do
              seu mercado.
            </p>
          </div>
          <Link
            to={paths.segmentos}
            className="group inline-flex shrink-0 items-center gap-2 text-base font-semibold text-brand-700 transition-all hover:gap-3"
          >
            Ver todos os segmentos
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map((seg) => (
            <SegmentCard key={seg.id} seg={seg} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
