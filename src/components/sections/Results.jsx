import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { stats, testimonials } from '../../data/content'
import { social } from '../../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'
import AnimatedCounter from '../ui/AnimatedCounter'

const videos = testimonials.slice(0, 3)

// Um número herói (o mais tangível: equipamentos entregues) e três de apoio —
// em vez de quatro tiles idênticos numa faixa, que soavam genéricos.
const hero = stats[1]
const support = [stats[0], stats[2], stats[3]]

export default function Results() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="max-w-2xl">
          <h2 className="text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
            Muita estrada — e resultado que dá pra medir.
          </h2>
        </motion.div>

        {/* Painel de indicadores com hierarquia: herói à esquerda, apoio à direita */}
        <div className="mt-12 grid overflow-hidden rounded-3xl bg-brand-700 text-white shadow-[var(--shadow-card)] lg:grid-cols-2">
          <div className="flex flex-col justify-center border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
            <p className="font-display text-6xl font-bold leading-none text-accent-400 sm:text-7xl">
              <AnimatedCounter value={hero.value} decimals={hero.decimals || 0} prefix={hero.prefix} suffix={hero.suffix} />
            </p>
            <p className="mt-4 max-w-sm text-lg font-semibold text-white">
              {hero.label}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
              Instalados e funcionando Brasil afora — de câmaras frias a catracas de escola.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {support.map((s) => (
              <div key={s.label} className="flex flex-col justify-center px-6 py-7 text-center sm:py-10">
                <p className="font-display text-4xl font-bold text-accent-400">
                  <AnimatedCounter value={s.value} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-200">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vídeos de clientes reais */}
        <motion.p variants={fadeUp} className="mt-16 text-lg font-semibold text-[var(--color-ink)]">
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

        <motion.div variants={fadeUp} className="mt-8">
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
