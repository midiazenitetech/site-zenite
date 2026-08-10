import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do Prédio Inteligente: a torre
// com janelas acendendo em cenários, o morador comandando pelo app e o
// selo de acesso liberado na portaria. Mesma linguagem das demais.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

// Janelas da torre: grade 3×5 (algumas acendem em sequência, "cenário ativo").
const WINDOWS = []
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 3; c++) {
    WINDOWS.push({ x: 128 + c * 34, y: 132 + r * 44, lit: (r + c) % 3 === 0, delay: (r * 3 + c) * 0.35 })
  }
}

export default function PredioInteligenteIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do Prédio Inteligente: torre com janelas acendendo em cenários, morador comandando pelo aplicativo e acesso liberado na portaria"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="478" cy="140" r="80" fill={CYAN} opacity="0.13" />
      <circle cx="500" cy="330" r="36" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={64 + c * 13} cy={96 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Torre do prédio ---------- */}
      <g>
        {/* corpo */}
        <rect x="112" y="112" width="120" height="262" rx="10" fill={NAVY} />
        <rect x="120" y="120" width="104" height="246" rx="7" fill={NAVY_DK} />
        {/* topo / platibanda */}
        <rect x="106" y="104" width="132" height="14" rx="7" fill={PETROL} />
        {/* antena com sinal */}
        <rect x="168" y="80" width="5" height="26" rx="2.5" fill={PETROL} />
        <motion.circle
          cx="170.5" cy="76" r="4" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* janelas — cenário acendendo em sequência */}
        {WINDOWS.map((w, i) =>
          w.lit ? (
            <motion.rect
              key={i} x={w.x} y={w.y} width="24" height="30" rx="4" fill={CYAN}
              animate={{ opacity: [0.25, 1, 0.25] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: w.delay }}
            />
          ) : (
            <rect key={i} x={w.x} y={w.y} width="24" height="30" rx="4" fill="#eaf2f8" opacity="0.16" />
          ),
        )}
        {/* portaria com porta de vidro */}
        <rect x="146" y="330" width="52" height="44" rx="6" fill={PETROL} />
        <rect x="154" y="338" width="36" height="36" rx="4" fill={CYAN} opacity="0.35" />
        <rect x="169" y="338" width="3" height="36" fill={NAVY_DK} />
        {/* leitor facial ao lado da porta */}
        <rect x="204" y="340" width="12" height="18" rx="3" fill={NAVY} />
        <motion.circle
          cx="210" cy="346" r="2.5" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Morador comandando pelo app ---------- */}
      <g>
        <ellipse cx="330" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.1" />
        <rect x="318" y="312" width="13" height="62" rx="6.5" fill={NAVY_DK} />
        <rect x="333" y="314" width="13" height="60" rx="6.5" fill={NAVY} />
        <path d="M316 372 q-5 2 -5 5 h18 v-5 z" fill="#0f1830" />
        <path d="M345 374 q7 0 10 3 v1 h-18 v-4 z" fill="#0f1830" />
        <path d="M312 246 q0 -8 19 -8 q19 0 19 8 l-3 62 q0 8 -16 8 q-16 0 -16 -8 z" fill="#0a5f93" />
        {/* braço segurando o celular */}
        <path d="M314 254 q-8 3 -8 10 l-1 20 q0 6 6 6 q6 0 7 -6 l4 -26 z" fill="#013a63" />
        <circle cx="309" cy="292" r="5.5" fill={SKIN} />
        <rect x="298" y="278" width="20" height="34" rx="6" fill={NAVY} />
        <rect x="301" y="282" width="14" height="24" rx="3" fill="#eaf2f8" />
        <motion.rect
          x="303" y="286" width="10" height="7" rx="2" fill={CYAN}
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="303" y="296" width="10" height="3" rx="1.5" fill={NAVY} opacity="0.3" />
        <rect x="325" y="224" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="332" cy="214" r="16" fill={SKIN} />
        <path d="M316 213 a16 16 0 0 1 32 -1 q-9 -8 -16 -8 q-9 0 -16 9 z" fill={NAVY_DK} />
        <circle cx="340" cy="214" r="1.7" fill={NAVY} />
      </g>

      {/* ---------- Nuvem local (processamento no prédio) ---------- */}
      <g>
        <circle cx="410" cy="112" r="26" fill={NAVY} />
        <circle cx="446" cy="98" r="33" fill={NAVY} />
        <circle cx="482" cy="114" r="25" fill={NAVY} />
        <rect x="408" y="110" width="78" height="29" rx="14.5" fill={NAVY} />
        {/* cadeado (LGPD: processamento local) */}
        <rect x="436" y="104" width="22" height="18" rx="5" fill="#eaf2f8" />
        <path d="M441 104 v-4 a6 6 0 0 1 12 0 v4" fill="none" stroke="#eaf2f8" strokeWidth="3.5" />
        <motion.circle
          cx="447" cy="113" r="3" fill={PETROL}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Trilhas: celular → nuvem → prédio ---------- */}
      <g stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55">
        <path d="M322 236 C 348 190 380 150 414 128" fill="none" />
        <path d="M406 130 C 340 148 268 132 216 118" fill="none" />
      </g>
      <motion.circle cx="324" cy="234"
        r="3.5" fill={CYAN}
        animate={{ cx: [324, 410], cy: [234, 130], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle cx="404" cy="131"
        r="3.5" fill={CYAN}
        animate={{ cx: [404, 220], cy: [131, 118], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
      />

      {/* ---------- Selo flutuante: acesso liberado na portaria ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="382" y="238" width="152" height="56" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <motion.circle
          cx="406" cy="266" r="13" fill={NAVY}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '406px 266px' }}
        />
        <path d="M400 266 l4 4 l8 -8" stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="428" y="252" width="88" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="428" y="266" width="58" height="6" rx="3" fill={NAVY} opacity="0.28" />
        <rect x="428" y="277" width="72" height="6" rx="3" fill={NAVY} opacity="0.18" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="262" cy="170" r="5" fill={CYAN}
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
