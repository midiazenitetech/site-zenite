import { motion } from 'framer-motion'
import { stats } from '../../data/content'
import { fadeUp, stagger, reveal } from '../../lib/motion'
import AnimatedCounter from '../ui/AnimatedCounter'

export default function Stats() {
  return (
    <section className="relative z-10 -mt-10 px-4 sm:px-6">
      <motion.div
        variants={stagger(0.12)}
        {...reveal}
        className="glass mx-auto grid max-w-5xl grid-cols-2 gap-2 overflow-hidden rounded-3xl p-2 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className="rounded-2xl px-4 py-7 text-center transition-colors hover:bg-brand-50/50"
          >
            <p className="text-4xl font-bold text-gradient sm:text-5xl">
              <AnimatedCounter
                value={s.value}
                decimals={s.decimals || 0}
                prefix={s.prefix}
                suffix={s.suffix}
              />
            </p>
            <p className="mt-2 text-sm font-medium text-[var(--color-ink-muted)]">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
