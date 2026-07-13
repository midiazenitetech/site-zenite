import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { segments, allSolutions } from '../data/content'
import { hasSegmentDetail, segmentDetailPath } from '../data/segmentDetails'
import { paths, contato } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import PageHeader from '../components/layout/PageHeader'

const solutionById = Object.fromEntries(allSolutions.map((s) => [s.id, s]))

function SegmentCard({ seg }) {
  const Icon = seg.icon
  const recs = seg.solutions.map((id) => solutionById[id]).filter(Boolean)
  // Segmentos com página de detalhe própria viram card clicável (link interno).
  const hasDetail = hasSegmentDetail(seg.id)
  const CardTag = hasDetail ? motion.create(Link) : motion.article
  const linkProps = hasDetail
    ? { to: segmentDetailPath(seg.id) }
    : { id: seg.id }
  return (
    <CardTag
      {...linkProps}
      variants={scaleIn}
      className={`group scroll-mt-28 flex flex-col rounded-3xl border border-hairline bg-white p-7 shadow-[var(--shadow-soft)] transition-all ${
        hasDetail
          ? 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600'
          : 'hover:shadow-[var(--shadow-card)]'
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-white transition-colors group-hover:bg-accent-500">
          <Icon className="h-7 w-7" />
        </span>
        <h2 className="text-xl font-bold text-[var(--color-ink)]">{seg.label}</h2>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
        {seg.description}
      </p>
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
          Soluções recomendadas
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {recs.map((s) => (
            <span key={s.id} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              {s.name}
            </span>
          ))}
        </div>
      </div>
      {hasDetail && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          Ver detalhes
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </CardTag>
  )
}

export default function SegmentosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Segmentos"
        title="Tecnologia sob medida para o seu mercado"
        description="Atendemos empresas de diversos portes e setores, com soluções adaptadas à realidade de cada operação. Encontre o seu segmento."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {segments.map((seg) => (
              <SegmentCard key={seg.id} seg={seg} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="border-t border-hairline bg-surface-soft px-4 py-16 sm:px-6">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-3xl text-center">
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            Não encontrou o seu segmento?
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-[var(--color-ink-muted)]">
            A gente adapta as soluções à realidade de qualquer operação. Fale com um
            especialista.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={paths.faleConosco}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 hover:bg-grape-600 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              Falar com especialista
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={contato.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-brand-700"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
