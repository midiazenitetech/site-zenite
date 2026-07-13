import { motion } from 'framer-motion'
import { Play, Award, Boxes, Users, ShieldCheck } from 'lucide-react'
import { stats, testimonials } from '../../data/content'
import { social } from '../../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'
import AnimatedCounter from '../ui/AnimatedCounter'

const videos = testimonials.slice(0, 3)

// Ícones dos indicadores (mesma ordem de `stats`).
const statIcons = [Award, Boxes, Users, ShieldCheck]
// Bordas internas do painel: 2×2 no mobile, 1×4 no desktop.
const statBorders = [
  'border-b border-r border-white/10 lg:border-b-0',
  'border-b border-white/10 lg:border-b-0 lg:border-r',
  'border-r border-white/10',
  '',
]

export default function Results() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:py-32">
      <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Resultados
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
            Números que fazem diferença.
          </h2>
        </motion.div>

        {/* Indicadores — painel navy no padrão das páginas de solução */}
        <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-3xl bg-brand-700 text-white shadow-[var(--shadow-card)] lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = statIcons[i]
            return (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className={`flex flex-col items-center gap-2 px-4 py-8 text-center ${statBorders[i]}`}
              >
                {Icon && (
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                    <Icon className="h-5 w-5" />
                  </span>
                )}
                <p className="font-display text-3xl font-bold text-accent-400 sm:text-4xl">
                  <AnimatedCounter value={s.value} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="text-sm font-semibold text-slate-200">{s.label}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Vídeos de clientes */}
        <motion.p variants={fadeUp} className="mt-14 text-center text-lg font-semibold text-[var(--color-ink)]">
          Veja resultados na prática
        </motion.p>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {videos.map((t) => (
            <motion.a
              key={t.client}
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={scaleIn}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-all hover:border-brand-200 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={t.poster}
                  alt={`Depoimento ${t.client} — ${t.solution}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 grid place-items-center bg-brand-900/25 transition-colors group-hover:bg-brand-900/35">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-base font-bold text-[var(--color-ink)]">{t.client}</p>
                <p className="text-sm text-[var(--color-ink-muted)]">{t.segment} · {t.solution}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-8 text-center">
          <a
            href={social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-base font-semibold text-brand-700 hover:text-brand-600"
          >
            Ver todos os depoimentos no YouTube →
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
