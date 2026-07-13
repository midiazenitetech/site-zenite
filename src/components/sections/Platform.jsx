import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Layers } from 'lucide-react'
import { solutions, platformBenefits } from '../../data/content'
import { paths } from '../../data/links'
import { fadeUp, stagger, reveal } from '../../lib/motion'
import { Dots, RadarPulse } from '../ui/Decor'

// Soluções dispostas em torno do hub central.
const nodes = solutions.slice(0, 8)
const R = 42 // raio em % do container
const ORBIT_SECONDS = 90 // uma volta completa — lento, quase imperceptível

const nodePosition = (i) => {
  const angle = (-90 + i * (360 / nodes.length)) * (Math.PI / 180)
  return { left: `${50 + R * Math.cos(angle)}%`, top: `${50 + R * Math.sin(angle)}%` }
}

function OrbitDiagram() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Anéis decorativos */}
      <div className="absolute inset-[6%] rounded-full border border-white/10" aria-hidden="true" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-white/10" aria-hidden="true" />
      {/* Glow + radar centrais */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500/25 blur-3xl"
        aria-hidden="true"
      />
      <RadarPulse
        className="left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2"
        ringClass="border-accent-400/30"
      />

      {/* Camada orbital: linhas + nós giram juntos em torno do hub; cada nó
          contra-gira para o ícone permanecer sempre na vertical. */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: ORBIT_SECONDS, repeat: Infinity, ease: 'linear' }}
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {nodes.map((s, i) => {
            const angle = (-90 + i * (360 / nodes.length)) * (Math.PI / 180)
            return (
              <line
                key={s.id}
                x1="50"
                y1="50"
                x2={50 + R * Math.cos(angle)}
                y2={50 + R * Math.sin(angle)}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.35"
                strokeDasharray="1.4 2.2"
              />
            )
          })}
        </svg>

        {nodes.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={s.id} className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2" style={nodePosition(i)}>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, type: 'spring', stiffness: 260, damping: 20 }}
                className="h-full w-full"
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: ORBIT_SECONDS, repeat: Infinity, ease: 'linear' }}
                  className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white text-brand-700 shadow-lg"
                  title={s.name}
                >
                  <Icon className="h-6 w-6" />
                </motion.div>
              </motion.div>
            </div>
          )
        })}
      </motion.div>

      {/* Hub central (fixo, acima da camada orbital) */}
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-3xl border border-white/15 bg-brand-700 text-white shadow-xl">
        <Layers className="h-7 w-7 text-accent-400" />
        <span className="mt-1 text-[11px] font-semibold">Zênite</span>
      </div>
    </div>
  )
}

export default function Platform() {
  return (
    <section className="relative overflow-hidden bg-brand-800 px-4 py-24 sm:px-6 lg:py-32">
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-accent-500/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute left-6 top-10 hidden lg:block" aria-hidden="true"><Dots tone="dark" /></div>
      <div className="pointer-events-none absolute bottom-10 right-6 hidden lg:block" aria-hidden="true"><Dots tone="dark" /></div>
      <motion.div
        {...reveal}
        variants={stagger(0.1)}
        className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2"
      >
        <motion.div variants={fadeUp}>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            Plataforma
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Várias soluções. Um só parceiro de tecnologia.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
            Em vez de contratar vários fornecedores desconectados, você tem tudo em um só lugar:
            soluções que conversam entre si, com um único ponto de contato e suporte.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {platformBenefits.map((b) => {
              const Icon = b.icon
              return (
                <div
                  key={b.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-400 text-brand-800 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold text-white">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{b.text}</p>
                </div>
              )
            })}
          </div>

          <Link
            to={paths.solucoes}
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-grape-500 px-6 py-3 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Conhecer a plataforma
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div variants={fadeUp}>
          <OrbitDiagram />
        </motion.div>
      </motion.div>
    </section>
  )
}
