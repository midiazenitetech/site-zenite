import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do PABX em Nuvem: a central na
// nuvem distribuindo as chamadas para telefone, computador e celular — com a
// pessoa atendendo pelo softphone. Mesma linguagem das demais ilustrações.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function PabxIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do PABX em Nuvem distribuindo chamadas da nuvem para telefone, computador e celular"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="486" cy="150" r="80" fill={CYAN} opacity="0.13" />
      <circle cx="108" cy="330" r="36" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={488 + c * 13} cy={318 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Nuvem central (a central telefônica) ---------- */}
      <g>
        <circle cx="230" cy="150" r="40" fill={NAVY} />
        <circle cx="285" cy="128" r="50" fill={NAVY} />
        <circle cx="340" cy="152" r="38" fill={NAVY} />
        <rect x="226" y="146" width="118" height="44" rx="22" fill={NAVY} />
        {/* ondas de sinal dentro da nuvem */}
        <motion.g
          stroke={CYAN}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M265 152 q8 -14 16 0" />
          <path d="M255 160 q18 -32 36 0" opacity="0.7" />
          <path d="M245 168 q28 -50 56 0" opacity="0.4" />
        </motion.g>
        <circle cx="273" cy="158" r="4" fill={CYAN} />
      </g>

      {/* ---------- Linhas da nuvem para os dispositivos ---------- */}
      <g stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55">
        <line x1="238" y1="196" x2="164" y2="288" />
        <line x1="285" y1="200" x2="285" y2="290" />
        <line x1="332" y1="196" x2="406" y2="288" />
      </g>
      <motion.circle cx="238" cy="198"
        r="3.5" fill={CYAN}
        animate={{ cx: [238, 168], cy: [198, 284], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle cx="285" cy="202"
        r="3.5" fill={CYAN}
        animate={{ cx: [285, 285], cy: [202, 286], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      />
      <motion.circle cx="332" cy="198"
        r="3.5" fill={CYAN}
        animate={{ cx: [332, 402], cy: [198, 284], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      />

      {/* ---------- Dispositivo 1: telefone de mesa ---------- */}
      <g>
        <rect x="128" y="288" width="72" height="72" rx="16" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <path d="M150 310 q0 -5 5 -5 l6 0 l3 8 l-4 5 q5 10 14 14 l5 -4 l8 3 l0 6 q0 5 -5 5 q-32 -4 -32 -32 z" fill={PETROL} />
        <motion.g
          stroke={CYAN}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.25, 0.9, 0.25] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M180 314 q6 8 0 16" />
          <path d="M188 309 q10 13 0 26" />
        </motion.g>
      </g>

      {/* ---------- Dispositivo 2: computador (softphone) ---------- */}
      <g>
        <rect x="249" y="288" width="72" height="72" rx="16" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <rect x="263" y="304" width="44" height="30" rx="4" fill={NAVY} />
        <rect x="267" y="308" width="36" height="22" rx="2" fill="#eaf2f8" />
        {/* barras de chamada em andamento */}
        {[0, 1, 2, 3].map((i) => (
          <motion.rect
            key={i}
            x={273 + i * 7}
            y="313"
            width="4"
            rx="2"
            fill={CYAN}
            initial={{ height: 6, y: 319 }}
            animate={{ height: [6, 12, 6], y: [319, 313, 319] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
        <rect x="279" y="336" width="12" height="6" rx="2" fill={NAVY} opacity="0.4" />
        <rect x="269" y="342" width="32" height="4" rx="2" fill={NAVY} opacity="0.25" />
      </g>

      {/* ---------- Dispositivo 3: celular ---------- */}
      <g>
        <rect x="370" y="288" width="72" height="72" rx="16" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <rect x="392" y="300" width="28" height="48" rx="7" fill={NAVY} />
        <rect x="396" y="306" width="20" height="32" rx="3" fill="#eaf2f8" />
        <motion.circle
          cx="406" cy="322" r="7" fill={CYAN}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '406px 322px' }}
        />
        <path d="M403 322 q0 -2 2 -2 l1.5 0 l1 2.5 l-1.5 1.5 q1.5 3 4 4 l1.5 -1 l2.5 1 l0 1.5 q0 2 -2 2 q-9 -1 -9 -9.5 z" fill="#fff" transform="translate(-1.5,-4)" />
        <circle cx="406" cy="343" r="2" fill="#eaf2f8" />
      </g>

      {/* ---------- Pessoa atendendo com headset ---------- */}
      <g>
        <ellipse cx="497" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.1" />
        <rect x="485" y="312" width="13" height="62" rx="6.5" fill={NAVY_DK} />
        <rect x="500" y="314" width="13" height="60" rx="6.5" fill={NAVY} />
        <path d="M483 372 q-5 2 -5 5 h18 v-5 z" fill="#0f1830" />
        <path d="M512 374 q7 0 10 3 v1 h-18 v-4 z" fill="#0f1830" />
        <path d="M479 246 q0 -8 19 -8 q19 0 19 8 l-3 62 q0 8 -16 8 q-16 0 -16 -8 z" fill="#0a5f93" />
        {/* braço segurando o fone do headset */}
        <path d="M481 254 q-7 2 -8 9 l-3 24 q-1 6 5 7 q6 1 7 -5 l5 -28 z" fill="#013a63" />
        <circle cx="477" cy="296" r="5.5" fill={SKIN} />
        <rect x="492" y="224" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="499" cy="214" r="16" fill={SKIN} />
        <path d="M483 213 a16 16 0 0 1 32 -1 q-9 -8 -16 -8 q-9 0 -16 9 z" fill={NAVY_DK} />
        <circle cx="507" cy="214" r="1.7" fill={NAVY} />
        {/* headset */}
        <path d="M483 208 a16 16 0 0 1 32 0" stroke={PETROL} strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="480" y="206" width="7" height="13" rx="3.5" fill={PETROL} />
        <path d="M485 219 q2 9 11 11" stroke={PETROL} strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="497" cy="232" r="3" fill={CYAN} />
      </g>

      {/* ---------- Selo flutuante "economia" ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="66" y="112" width="126" height="46" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="90" cy="135" r="13" fill={NAVY} />
        <path d="M85 135 l4 -6 l3 4 l4 -7" stroke={CYAN} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="rotate(180 90.5 133)" />
        <rect x="110" y="124" width="66" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="110" y="138" width="44" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="440" cy="220" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="70" y="220" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [220, 208, 220], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '76px 226px' }}
      />
    </motion.svg>
  )
}
