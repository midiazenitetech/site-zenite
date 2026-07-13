import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Phone, Video, ChevronLeft } from 'lucide-react'

// Painel flutuante 9:16 — interface simplificada do WhatsApp. A conversa entre
// o CLIENTE (bolhas verdes, à direita) e o BOT da Zênite (bolhas brancas, à
// esquerda; avatar = cabeça do Zênio) roda em LOOP, sem texto (barras no lugar
// das linhas), com indicador de "digitando" antes de cada resposta do bot.
// É o 1º de 3 painéis flutuantes previstos para o Hero.

const ZENIO = '/assets/brand/zenio-cabeca.svg'

// Roteiro da conversa (sem texto): cada bolha define as larguras das "linhas".
const SCRIPT = [
  { from: 'user', lines: [64, 40] },
  { from: 'bot', lines: [88, 72, 46] },
  { from: 'user', lines: [52] },
  { from: 'bot', lines: [80, 58] },
]

// "Digitando…" (três pontinhos) na bolha do bot.
function Typing() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-slate-400"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}

// Bolha de mensagem. Barras = linhas de texto (sem texto real).
function Bubble({ from, lines }) {
  const isBot = from === 'bot'
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      <div
        className={`max-w-[76%] rounded-2xl px-3 py-2.5 shadow-sm ${
          isBot ? 'rounded-tl-sm bg-white' : 'rounded-tr-sm bg-[#d9fdd3]'
        }`}
      >
        <div className="space-y-1.5">
          {lines.map((w, i) => (
            <span
              key={i}
              className={`block h-[6px] rounded-full ${isBot ? 'bg-slate-300' : 'bg-[#8fbf7f]'}`}
              style={{ width: w }}
            />
          ))}
        </div>
        {/* horário + confirmação de leitura (só nas enviadas) */}
        <div className="mt-1 flex items-center justify-end gap-1">
          <span className="block h-[4px] w-4 rounded-full bg-black/10" />
          {!isBot && (
            <svg viewBox="0 0 16 11" className="h-2.5 w-3.5 text-[#53bdeb]" fill="none">
              <path d="M1 6l3 3 6-7M6 9l1 0.5 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function WhatsAppPanel({ className = '' }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? SCRIPT.length : 0)
  const [typing, setTyping] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (reduce) return
    let alive = true
    const timers = []
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)))
    async function run() {
      while (alive) {
        setFading(false)
        setShown(0)
        await wait(650)
        for (let i = 0; i < SCRIPT.length && alive; i++) {
          if (SCRIPT[i].from === 'bot') {
            setTyping(true)
            await wait(1050)
            if (!alive) return
            setTyping(false)
          }
          setShown(i + 1)
          await wait(SCRIPT[i].from === 'bot' ? 1450 : 1150)
        }
        await wait(1700)
        setFading(true)
        await wait(480)
      }
    }
    run()
    return () => {
      alive = false
      timers.forEach(clearTimeout)
    }
  }, [reduce])

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {/* brilho de apoio (cor sólida com blur — sem degradê) */}
      <span aria-hidden="true" className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent-400/15 blur-3xl" />

      {/* flutuação contínua sutil */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[2.25rem] border border-black/5 bg-white shadow-[var(--shadow-glow)] ring-1 ring-black/5"
      >
        {/* Cabeçalho do WhatsApp */}
        <div className="flex items-center gap-2.5 bg-[#075e54] px-3.5 py-3 text-white">
          <ChevronLeft className="h-5 w-5 shrink-0 opacity-90" />
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
            <img src={ZENIO} alt="Zênio, assistente virtual da Zênite" className="h-8 w-8 object-contain" />
          </span>
          <div className="flex-1">
            <span className="block h-[7px] w-24 rounded-full bg-white/85" />
            <span className="mt-1.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
              <span className="block h-[5px] w-10 rounded-full bg-white/45" />
            </span>
          </div>
          <Video className="h-[18px] w-[18px] shrink-0 opacity-90" />
          <Phone className="h-[18px] w-[18px] shrink-0 opacity-90" />
        </div>

        {/* Área da conversa */}
        <div className="relative h-full bg-[#ece5dd]">
          {/* leve textura de papel de parede (pontinhos) */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            aria-hidden="true"
            style={{
              backgroundImage: 'radial-gradient(rgba(0,0,0,0.035) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />
          <motion.div
            animate={{ opacity: fading ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex h-full flex-col justify-end gap-2 px-3 pb-16 pt-3"
          >
            {SCRIPT.slice(0, shown).map((m, i) => (
              <Bubble key={i} from={m.from} lines={m.lines} />
            ))}
            {typing && <Typing />}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
