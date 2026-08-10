import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena das Câmaras Frias: a câmara
// refrigerada com sensor enviando leituras para a nuvem e o alerta de
// temperatura chegando no celular do gestor. Mesma linguagem das demais.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function CamarasFriasIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do monitoramento de câmaras frias: sensor enviando a temperatura para a nuvem e alerta chegando no celular"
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

      {/* ---------- Câmara fria ---------- */}
      <g>
        {/* corpo da câmara */}
        <rect x="96" y="164" width="188" height="208" rx="14" fill={NAVY} />
        <rect x="104" y="172" width="172" height="192" rx="10" fill={NAVY_DK} />
        {/* porta com puxador */}
        <rect x="118" y="186" width="98" height="164" rx="8" fill={PETROL} />
        <rect x="204" y="248" width="7" height="40" rx="3.5" fill="#eaf2f8" opacity="0.85" />
        {/* frisos da porta */}
        <rect x="130" y="200" width="74" height="5" rx="2.5" fill="#ffffff" opacity="0.14" />
        <rect x="130" y="334" width="74" height="5" rx="2.5" fill="#ffffff" opacity="0.14" />
        {/* floco de neve na porta */}
        <g stroke={CYAN} strokeWidth="4" strokeLinecap="round">
          <line x1="167" y1="244" x2="167" y2="292" />
          <line x1="146" y1="256" x2="188" y2="280" />
          <line x1="188" y1="256" x2="146" y2="280" />
          <line x1="167" y1="252" x2="160" y2="245" />
          <line x1="167" y1="252" x2="174" y2="245" />
          <line x1="167" y1="284" x2="160" y2="291" />
          <line x1="167" y1="284" x2="174" y2="291" />
        </g>
        {/* display de temperatura da câmara */}
        <rect x="228" y="196" width="42" height="26" rx="6" fill="#0f1830" />
        <motion.text
          x="249" y="214" textAnchor="middle" fontSize="12" fontWeight="700" fill={CYAN} fontFamily="ui-monospace, monospace"
          animate={{ opacity: [1, 0.45, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          −18°
        </motion.text>
        {/* sensor no topo da câmara */}
        <rect x="236" y="146" width="26" height="18" rx="5" fill={PETROL} />
        <circle cx="249" cy="155" r="3.5" fill={CYAN} />
        {/* ondas do sensor */}
        <motion.g
          stroke={CYAN} strokeWidth="3" fill="none" strokeLinecap="round"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M258 140 q10 -12 24 -8" />
          <path d="M260 128 q16 -18 38 -11" opacity="0.6" />
        </motion.g>
        {/* vapor frio saindo da base */}
        <motion.g
          fill="#ffffff" opacity="0.5"
          animate={{ y: [0, -6, 0], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="112" cy="368" r="7" />
          <circle cx="126" cy="374" r="5" />
          <circle cx="270" cy="370" r="6" />
        </motion.g>
      </g>

      {/* ---------- Nuvem (plataforma de monitoramento) ---------- */}
      <g>
        <circle cx="330" cy="112" r="26" fill={NAVY} />
        <circle cx="366" cy="98" r="33" fill={NAVY} />
        <circle cx="402" cy="114" r="25" fill={NAVY} />
        <rect x="328" y="110" width="78" height="29" rx="14.5" fill={NAVY} />
        {/* termômetro dentro da nuvem */}
        <rect x="362" y="94" width="7" height="26" rx="3.5" fill="#eaf2f8" />
        <motion.rect
          x="364" width="3" rx="1.5" fill={CYAN}
          initial={{ y: 108, height: 10 }}
          animate={{ y: [108, 100, 108], height: [10, 18, 10] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="365.5" cy="124" r="6.5" fill={CYAN} />
        <motion.circle
          cx="384" cy="112" r="3" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Trilhas: sensor → nuvem → celular ---------- */}
      <g stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55">
        <path d="M268 132 C 292 108 312 102 336 104" fill="none" />
        <path d="M398 138 C 424 168 448 196 464 224" fill="none" />
      </g>
      <motion.circle cx="270" cy="130"
        r="3.5" fill={CYAN}
        animate={{ cx: [270, 334], cy: [130, 105], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle cx="400" cy="140"
        r="3.5" fill={CYAN}
        animate={{ cx: [400, 462], cy: [140, 222], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
      />

      {/* ---------- Pessoa recebendo o alerta no celular ---------- */}
      <g>
        <ellipse cx="480" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.1" />
        <rect x="468" y="312" width="13" height="62" rx="6.5" fill={NAVY_DK} />
        <rect x="483" y="314" width="13" height="60" rx="6.5" fill={NAVY} />
        <path d="M466 372 q-5 2 -5 5 h18 v-5 z" fill="#0f1830" />
        <path d="M495 374 q7 0 10 3 v1 h-18 v-4 z" fill="#0f1830" />
        <path d="M462 246 q0 -8 19 -8 q19 0 19 8 l-3 62 q0 8 -16 8 q-16 0 -16 -8 z" fill="#0a5f93" />
        {/* braço segurando o celular */}
        <path d="M464 254 q-8 3 -8 10 l-1 20 q0 6 6 6 q6 0 7 -6 l4 -26 z" fill="#013a63" />
        <circle cx="459" cy="292" r="5.5" fill={SKIN} />
        <rect x="448" y="278" width="20" height="34" rx="6" fill={NAVY} />
        <rect x="451" y="282" width="14" height="24" rx="3" fill="#eaf2f8" />
        <motion.rect
          x="453" y="286" width="10" height="7" rx="2" fill={CYAN}
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="453" y="296" width="10" height="3" rx="1.5" fill={NAVY} opacity="0.3" />
        <rect x="475" y="224" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="482" cy="214" r="16" fill={SKIN} />
        <path d="M466 213 a16 16 0 0 1 32 -1 q-9 -8 -16 -8 q-9 0 -16 9 z" fill={NAVY_DK} />
        <circle cx="490" cy="214" r="1.7" fill={NAVY} />
      </g>

      {/* ---------- Selo flutuante: alerta de temperatura ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="330" y="238" width="152" height="50" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <motion.circle
          cx="354" cy="263" r="13" fill={NAVY}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '354px 263px' }}
        />
        <path d="M354 256 v8 m0 4 v0.5" stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <rect x="376" y="250" width="88" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="376" y="264" width="58" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="312" cy="196" r="5" fill={CYAN}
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
