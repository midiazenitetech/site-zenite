import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do Avant Charge: carro elétrico
// carregando na estação (wallbox), energia fluindo pelo cabo, bateria
// enchendo e a recarga monitorada pela nuvem. Mesma linguagem das demais.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'

export default function AvantChargeIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do Avant Charge: carro elétrico carregando na estação, com a bateria enchendo e a recarga monitorada na nuvem"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="130" cy="150" r="80" fill={CYAN} opacity="0.13" />
      <circle cx="108" cy="330" r="36" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={488 + c * 13} cy={98 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Carro elétrico (vista lateral) ---------- */}
      <g>
        <ellipse cx="220" cy="374" rx="130" ry="7" fill={NAVY} opacity="0.1" />
        {/* cabine */}
        <path d="M138 288 q30 -44 92 -44 q56 0 80 44 z" fill={PETROL} />
        <path d="M154 284 q24 -32 74 -32 q44 0 62 32 z" fill="#eaf2f8" />
        <rect x="226" y="252" width="5" height="32" fill={PETROL} />
        {/* corpo */}
        <rect x="96" y="284" width="238" height="56" rx="24" fill={NAVY} />
        {/* farol e lanterna */}
        <rect x="98" y="296" width="14" height="8" rx="4" fill={CYAN} />
        <rect x="322" y="296" width="10" height="8" rx="4" fill={PETROL} />
        {/* porta de recarga (na traseira, perto do wallbox) */}
        <circle cx="318" cy="290" r="6" fill={NAVY_DK} stroke={CYAN} strokeWidth="2" />
        {/* rodas */}
        <circle cx="158" cy="340" r="23" fill="#0f1830" />
        <circle cx="158" cy="340" r="10" fill="#eaf2f8" />
        <circle cx="284" cy="340" r="23" fill="#0f1830" />
        <circle cx="284" cy="340" r="10" fill="#eaf2f8" />
        {/* raio (elétrico) na porta */}
        <path d="M196 300 l-8 12 h7 l-5 10 l13 -14 h-7 l6 -8 z" fill={CYAN} />
      </g>

      {/* ---------- Estação de recarga (wallbox em totem) ---------- */}
      <g>
        <rect x="437" y="258" width="14" height="116" rx="7" fill={NAVY_DK} />
        <rect x="416" y="366" width="56" height="8" rx="4" fill={NAVY_DK} />
        <rect x="408" y="166" width="72" height="100" rx="14" fill={NAVY} />
        {/* visor com raio piscando */}
        <rect x="416" y="174" width="56" height="46" rx="8" fill={NAVY_DK} />
        <motion.path
          d="M446 182 l-10 15 h8 l-6 13 l16 -18 h-8 l7 -10 z" fill={CYAN}
          animate={{ opacity: [1, 0.45, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* LED de status */}
        <motion.circle
          cx="444" cy="238" r="5" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="424" y="250" width="40" height="5" rx="2.5" fill="#ffffff" opacity="0.14" />
      </g>

      {/* ---------- Cabo de recarga + energia fluindo ---------- */}
      <path d="M410 262 C 372 286 348 292 324 291" fill="none" stroke={NAVY_DK} strokeWidth="6" strokeLinecap="round" />
      <motion.circle cx="406" cy="263"
        r="3.2" fill={CYAN}
        animate={{ cx: [406, 330], cy: [263, 291], opacity: [0, 1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle cx="406" cy="263"
        r="3.2" fill={CYAN}
        animate={{ cx: [406, 330], cy: [263, 291], opacity: [0, 1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      />

      {/* ---------- Nuvem (monitoramento remoto) ---------- */}
      <g>
        <circle cx="290" cy="112" r="26" fill={NAVY} />
        <circle cx="326" cy="98" r="33" fill={NAVY} />
        <circle cx="362" cy="114" r="25" fill={NAVY} />
        <rect x="288" y="110" width="78" height="29" rx="14.5" fill={NAVY} />
        {/* raio dentro da nuvem */}
        <motion.path
          d="M330 96 l-9 14 h7 l-5 12 l14 -16 h-7 l6 -10 z" fill={CYAN}
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="348" cy="122" r="3" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Trilha: estação → nuvem ---------- */}
      <g stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55">
        <path d="M440 158 C 428 136 400 118 370 110" fill="none" />
      </g>
      <motion.circle cx="438" cy="156"
        r="3.5" fill={CYAN}
        animate={{ cx: [438, 372], cy: [156, 111], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ---------- Selo flutuante: bateria enchendo ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="84" y="170" width="160" height="56" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        {/* bateria */}
        <rect x="100" y="186" width="46" height="24" rx="6" fill="none" stroke={NAVY} strokeWidth="2.5" />
        <rect x="146" y="192" width="5" height="12" rx="2" fill={NAVY} />
        <motion.rect
          x="104" y="190" height="16" rx="3" fill={CYAN}
          initial={{ width: 10 }}
          animate={{ width: [10, 38, 10] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* linhas do selo */}
        <rect x="160" y="184" width="66" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="160" y="199" width="44" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="392" cy="196" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="70" y="112" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [112, 100, 112], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '76px 118px' }}
      />
    </motion.svg>
  )
}
