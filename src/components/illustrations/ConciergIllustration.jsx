import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena da ConciergIA: atendente com
// headset diante do painel unificado, a ZIPY IA respondendo no chat e a
// central telefônica sendo atendida pela IA. Mesma linguagem das demais.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function ConciergIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração de uma atendente com headset usando o painel da ConciergIA enquanto a IA responde clientes no WhatsApp e no telefone"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="120" cy="140" r="80" fill={CYAN} opacity="0.13" />
      <circle cx="492" cy="330" r="36" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={70 + c * 13} cy={318 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      {/* chão / mesa */}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />
      <rect x="196" y="300" width="290" height="10" rx="5" fill={PETROL} opacity="0.5" />
      <rect x="216" y="310" width="12" height="62" rx="5" fill={PETROL} opacity="0.35" />
      <rect x="452" y="310" width="12" height="62" rx="5" fill={PETROL} opacity="0.35" />

      {/* ---------- Monitor com painel de conversas ---------- */}
      <g>
        <rect x="318" y="150" width="176" height="128" rx="12" fill={NAVY} />
        <rect x="328" y="160" width="156" height="108" rx="8" fill="#ffffff" />
        <rect x="396" y="278" width="14" height="16" rx="4" fill={NAVY_DK} />
        <rect x="374" y="292" width="60" height="8" rx="4" fill={NAVY_DK} />
        {/* cabeçalho do painel */}
        <rect x="336" y="168" width="64" height="9" rx="4.5" fill={PETROL} opacity="0.85" />
        <circle cx="474" cy="172" r="3" fill={CYAN} />
        {/* bolha do cliente */}
        <rect x="336" y="188" width="88" height="18" rx="8" fill={NAVY} opacity="0.09" />
        <rect x="343" y="193" width="58" height="7" rx="3.5" fill={NAVY} opacity="0.3" />
        {/* bolha da ZIPY IA (pulsa) */}
        <motion.g
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="368" y="214" width="108" height="24" rx="9" fill={CYAN} opacity="0.25" />
          <rect x="368" y="214" width="108" height="24" rx="9" fill="none" stroke={CYAN} strokeWidth="1.8" />
          <rect x="376" y="220" width="70" height="6" rx="3" fill={PETROL} />
          <rect x="376" y="229" width="44" height="4.5" rx="2.25" fill={PETROL} opacity="0.4" />
        </motion.g>
        {/* indicador digitando */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={344 + i * 10}
            cy="252"
            r="3"
            fill={NAVY}
            opacity="0.3"
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
          />
        ))}
      </g>

      {/* ---------- Atendente com headset ---------- */}
      <g>
        <ellipse cx="258" cy="374" rx="40" ry="8" fill={NAVY} opacity="0.1" />
        {/* cadeira */}
        <rect x="238" y="330" width="44" height="12" rx="6" fill={NAVY_DK} opacity="0.5" />
        <rect x="254" y="340" width="12" height="34" rx="5" fill={NAVY_DK} opacity="0.4" />
        {/* corpo */}
        <path d="M232 258 q0 -9 28 -9 q28 0 28 9 l-4 60 q0 9 -24 9 q-24 0 -24 -9 z" fill="#0a5f93" />
        {/* braço apontando ao teclado */}
        <path d="M282 268 q10 3 14 12 l8 18 q2 6 -4 8 q-6 2 -8 -4 l-10 -22 z" fill="#013a63" />
        <circle cx="301" cy="304" r="6" fill={SKIN} />
        {/* pescoço + cabeça */}
        <rect x="252" y="234" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="259" cy="222" r="17" fill={SKIN} />
        <path d="M242 221 a17 17 0 0 1 34 -1 q-9 -8 -17 -8 q-9 0 -17 9 z" fill={NAVY_DK} />
        <circle cx="267" cy="222" r="1.8" fill={NAVY} />
        {/* headset */}
        <path d="M242 216 a17 17 0 0 1 34 0" stroke={PETROL} strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="238" y="214" width="7" height="14" rx="3.5" fill={PETROL} />
        <path d="M244 228 q2 10 12 12" stroke={PETROL} strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="258" cy="241" r="3" fill={CYAN} />
      </g>

      {/* ---------- Card da central telefônica (IA atendeu) ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="88" y="180" width="132" height="52" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="112" cy="206" r="13" fill={PETROL} />
        <path d="M106 202 q0 -3 3 -3 l2 3 l-2 3 q4 6 8 8 l3 -2 l3 2 q0 3 -3 3 q-14 -2 -14 -14 z" fill="#fff" />
        <rect x="132" y="194" width="72" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="132" y="208" width="48" height="6" rx="3" fill={NAVY} opacity="0.28" />
        {/* ondas de voz */}
        <motion.g
          stroke={CYAN}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.25, 0.9, 0.25] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M226 196 q8 10 0 20" />
          <path d="M236 190 q12 16 0 32" />
        </motion.g>
      </motion.g>

      {/* ---------- Sinal do card de ligação até o painel ---------- */}
      <line x1="224" y1="236" x2="330" y2="180" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55" />
      <motion.circle cx="228" cy="233"
        r="3.5"
        fill={CYAN}
        animate={{ cx: [228, 324], cy: [233, 184], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ---------- Selo flutuante "resolvido pela IA" ---------- */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        <rect x="404" y="96" width="140" height="44" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="426" cy="118" r="12" fill={NAVY} />
        <path d="M420.5 118 l4 4 l7.5 -8" stroke={CYAN} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="446" y="106" width="80" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="446" y="120" width="54" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="150" cy="300" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="540" y="210" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [210, 198, 210], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '546px 216px' }}
      />
    </motion.svg>
  )
}
