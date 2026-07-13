import { motion } from 'framer-motion'

// ============================================================
// Grafismos decorativos compartilhados (padrão visual GuardIA).
// Todos são puramente visuais: aria-hidden e pointer-events-none
// quando fizer sentido no ponto de uso.
// ============================================================

// Grade de pontinhos 4×4.
export function Dots({ tone = 'light' }) {
  const fill = tone === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(33,48,87,0.13)'
  const cells = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cells.push(<circle key={`${r}-${c}`} cx={4 + c * 13} cy={4 + r * 13} r="2.2" fill={fill} />)
  return (
    <svg width="55" height="55" viewBox="0 0 55 55" aria-hidden="true">
      {cells}
    </svg>
  )
}

// Cruzeta fina (acento gráfico).
export function PlusMark({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2v12M2 8h12" stroke="#6fa5cb" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// Anéis de radar que pulsam — tema de vigilância/tecnologia ativa.
export function RadarPulse({ className = 'left-1/2 top-16 h-[26rem] w-[26rem] -translate-x-1/2 sm:top-20 sm:h-[34rem] sm:w-[34rem]', ringClass = 'border-accent-400/60' }) {
  return (
    <div className={`pointer-events-none absolute z-0 ${className}`} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className={`absolute inset-0 rounded-full border ${ringClass}`}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.25, opacity: [0, 0.45, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: i * 2, ease: 'linear' }}
        />
      ))}
    </div>
  )
}

// Pilha de marcas sobrepostas com fade aplicado no GRUPO (100% na esquerda,
// 0% exatamente na borda direita do agrupamento). O p-[3px] afasta as marcas
// das bordas da área mascarada para os anéis não serem fatiados.
export function LogoStack({ logos, max = 4, sizeClass = 'h-12 w-12', overlapClass = '-ml-3.5' }) {
  if (!logos?.length) return null
  return (
    <div
      className="flex w-fit p-[3px]"
      style={{
        maskImage: 'linear-gradient(to right, #000 0%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, #000 0%, transparent 100%)',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
      }}
    >
      {logos.slice(0, max).map((l, i) => (
        <img
          key={l.src}
          src={l.src}
          alt={l.alt}
          className={`relative rounded-full bg-white object-cover ring-2 ring-white first:ml-0 ${sizeClass} ${overlapClass}`}
          style={{ zIndex: logos.length - i }}
        />
      ))}
    </div>
  )
}
