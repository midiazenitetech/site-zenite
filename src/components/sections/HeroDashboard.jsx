import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ShieldCheck, MessageCircle, Activity } from 'lucide-react'

// Painel-produto "ao vivo" do Hero: reconstrução da direção do dashboard que
// reage ao mouse (tilt 3D), com anel de disponibilidade, mini-gráfico e um feed
// de eventos em tempo real. Fundo navy para destacar do fundo claro do Hero.
// Fica lado a lado com o texto no desktop e é ocultado no mobile (Hero.jsx).
// Paleta em tokens da marca. SEM degradê.

const FEED = [
  { icon: ShieldCheck, text: 'Acesso liberado — Portaria', time: 'agora', live: true },
  { icon: MessageCircle, text: 'Novo atendimento no WhatsApp', time: '1 min' },
  { icon: Activity, text: 'Consumo de energia normalizado', time: '4 min' },
]

// Anel de disponibilidade (donut SVG). 99,9% ≈ anel quase completo.
function UptimeRing() {
  const r = 34
  const c = 2 * Math.PI * r
  const pct = 0.999
  return (
    <div className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center">
      <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
        <circle cx="44" cy="44" r={r} fill="none" stroke="#2a3a5f" strokeWidth="8" />
        <motion.circle
          cx="44" cy="44" r={r} fill="none" stroke="#50c0db" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-lg font-bold text-white">99,9%</span>
      </div>
    </div>
  )
}

// Mini-gráfico (sparkline) ascendente.
function Sparkline() {
  const pts = [3, 8, 6, 12, 10, 16, 14, 20, 24]
  const w = 132
  const h = 46
  const max = 26
  const step = w / (pts.length - 1)
  const coords = pts.map((v, i) => [i * step, h - (v / max) * h])
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `0,${h} ${line} ${w},${h}`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-[46px] w-full" preserveAspectRatio="none">
      <polygon points={area} fill="#50c0db" opacity="0.12" />
      <motion.polyline
        points={line} fill="none" stroke="#50c0db" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.4 }}
      />
    </svg>
  )
}

export default function HeroDashboard() {
  const reduce = useReducedMotion()
  const ref = useRef(null)

  // Tilt 3D conforme a posição do mouse sobre o painel.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 })

  const onMove = (e) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="relative [perspective:1200px]"
    >
      {/* brilho de apoio (cor sólida com blur — sem degradê) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-accent-400/15 blur-3xl"
      />

      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: reduce ? 0 : rx, rotateY: reduce ? 0 : ry, transformStyle: 'preserve-3d' }}
        className="relative w-full rounded-3xl border border-white/10 bg-brand-900 p-6 shadow-[var(--shadow-glow)]"
      >
        {/* cabeçalho */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-400 font-display text-sm font-bold text-brand-900">
              Z
            </span>
            <span className="font-display text-sm font-semibold text-white">Central Zênite</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-400">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-400" />
            </span>
            Ao vivo
          </span>
        </div>

        {/* métricas: anel de disponibilidade + mini-gráfico */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-white/[0.04] p-4">
            <UptimeRing />
            <div>
              <p className="text-xs text-white/55">Disponibilidade</p>
              <p className="mt-0.5 text-sm font-semibold text-white">SLA garantido</p>
            </div>
          </div>
          <div className="rounded-2xl bg-white/[0.04] p-4">
            <div className="flex items-baseline justify-between">
              <p className="text-xs text-white/55">Atendimentos hoje</p>
              <p className="font-display text-lg font-bold text-white">1.284</p>
            </div>
            <div className="mt-2">
              <Sparkline />
            </div>
          </div>
        </div>

        {/* feed em tempo real */}
        <div className="mt-3 rounded-2xl bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-white/70">Atividade em tempo real</p>
          </div>
          <ul className="mt-3 space-y-2.5">
            {FEED.map(({ icon: Icon, text, time, live }, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                className="flex items-center gap-3"
              >
                <span
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    live ? 'bg-accent-400 text-brand-900' : 'bg-white/10 text-accent-400'
                  }`}
                >
                  {live && !reduce && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute h-8 w-8 rounded-lg bg-accent-400/40"
                      animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] text-white/85">{text}</span>
                <span className="shrink-0 text-[11px] text-white/45">{time}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  )
}
