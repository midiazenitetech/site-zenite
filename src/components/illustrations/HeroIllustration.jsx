import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena da GuardIA: uma pessoa passando por
// um gate/catraca com reconhecimento facial, quiosque escaneando o rosto e
// "acesso liberado". Feita à mão na paleta da Zênite, com animações sutis.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function HeroIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração de uma pessoa passando por um gate com reconhecimento facial da GuardIA"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="470" cy="150" r="92" fill={CYAN} opacity="0.14" />
      <circle cx="118" cy="120" r="40" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.35" />
      {/* pontinhos decorativos */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={70 + c * 13} cy={330 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      {/* chão */}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Planta (vida na cena) ---------- */}
      <g>
        <ellipse cx="108" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.08" />
        <path d="M92 344 h32 l-4 30 h-24 z" fill={PETROL} />
        <path d="M108 344 c-2 -22 -16 -30 -28 -30 c4 18 12 26 28 30 z" fill={CYAN} opacity="0.9" />
        <path d="M108 344 c2 -26 14 -34 28 -34 c-2 20 -12 30 -28 34 z" fill={NAVY} />
        <path d="M108 346 c0 -18 6 -30 6 -30 c4 14 0 26 -6 30 z" fill={CYAN} />
      </g>

      {/* ---------- Gate: pilares da catraca ---------- */}
      <g>
        <ellipse cx="218" cy="372" rx="28" ry="7" fill={NAVY} opacity="0.08" />
        <ellipse cx="382" cy="372" rx="28" ry="7" fill={NAVY} opacity="0.08" />
        {/* painel de vidro entre os pilares (aberto) */}
        <rect x="240" y="286" width="120" height="70" rx="8" fill={CYAN} opacity="0.1" />
        {/* pilar esquerdo */}
        <rect x="198" y="250" width="42" height="122" rx="15" fill={NAVY} />
        <rect x="204" y="258" width="30" height="12" rx="6" fill={NAVY_DK} />
        <motion.rect
          x="207" y="262" width="24" height="5" rx="2.5" fill={CYAN}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* pilar direito */}
        <rect x="360" y="250" width="42" height="122" rx="15" fill={NAVY} />
        <rect x="366" y="258" width="30" height="12" rx="6" fill={NAVY_DK} />
        <motion.rect
          x="369" y="262" width="24" height="5" rx="2.5" fill={CYAN}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />
        {/* seta no chão indicando passagem liberada */}
        <motion.path
          d="M292 366 h14 l-2 -6 l10 8 l-10 8 l2 -6 h-14 z"
          fill={CYAN}
          animate={{ opacity: [0.35, 1, 0.35], x: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Pessoa (flat, de perfil, indo em direção ao quiosque) ---------- */}
      <g>
        <ellipse cx="300" cy="374" rx="40" ry="8" fill={NAVY} opacity="0.1" />
        {/* pernas */}
        <rect x="286" y="316" width="15" height="58" rx="7" fill={NAVY_DK} />
        <rect x="302" y="318" width="15" height="56" rx="7" fill={NAVY} />
        {/* sapatos */}
        <path d="M284 372 q-6 2 -6 6 h21 v-6 z" fill="#0f1830" />
        <path d="M317 374 q8 0 12 4 v2 h-21 v-6 z" fill="#0f1830" />
        {/* corpo / camisa */}
        <path d="M280 252 q0 -8 20 -8 q20 0 20 8 l-3 62 q0 8 -17 8 q-17 0 -17 -8 z" fill="#0a5f93" />
        {/* braço da frente */}
        <path d="M317 256 q7 1 7 9 l-2 40 q0 6 -6 6 q-6 0 -6 -6 l1 -42 z" fill="#013a63" />
        <circle cx="316" cy="312" r="6" fill={SKIN} />
        {/* pescoço + cabeça */}
        <rect x="296" y="230" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="303" cy="219" r="17" fill={SKIN} />
        <path d="M286 218 a17 17 0 0 1 34 -1 q-9 -8 -17 -8 q-9 0 -17 9 z" fill={NAVY} />
        <circle cx="312" cy="219" r="1.8" fill={NAVY} />

        {/* brackets de detecção facial ao redor da cabeça */}
        <motion.g
          stroke={CYAN}
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M283 206 v-6 h6" />
          <path d="M323 206 v-6 h-6" />
          <path d="M283 232 v6 h6" />
          <path d="M323 232 v6 h-6" />
        </motion.g>
      </g>

      {/* ---------- Feixe de reconhecimento (pessoa → quiosque) ---------- */}
      <line x1="326" y1="216" x2="452" y2="214" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.6" />
      <motion.circle
        cx="326" cy="216" r="3.5" fill={CYAN}
        animate={{ cx: [330, 448], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ---------- Quiosque de reconhecimento facial ---------- */}
      <g>
        <ellipse cx="496" cy="374" rx="30" ry="7" fill={NAVY} opacity="0.09" />
        <rect x="491" y="250" width="10" height="122" rx="5" fill={PETROL} />
        {/* corpo da tela */}
        <rect x="446" y="176" width="100" height="112" rx="14" fill={NAVY} />
        <circle cx="496" cy="185" r="2.6" fill={CYAN} />
        {/* UI da tela */}
        <rect x="456" y="196" width="80" height="82" rx="9" fill="#ffffff" />
        {/* avatar reconhecido (cabeça + ombros) */}
        <circle cx="496" cy="215" r="8.5" fill={NAVY} />
        <path d="M481 241 q0 -16 15 -16 q15 0 15 16 z" fill={NAVY} />
        {/* brackets no rosto da tela */}
        <g stroke={CYAN} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M478 212 v-5 h5" />
          <path d="M514 212 v-5 h-5" />
          <path d="M478 234 v5 h5" />
          <path d="M514 234 v5 h-5" />
        </g>
        {/* linha de scan */}
        <motion.rect
          x="480" width="32" height="2.6" rx="1.3" fill={CYAN}
          animate={{ y: [206, 240, 206] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* status "liberado" na base da tela */}
        <rect x="466" y="256" width="60" height="14" rx="7" fill="#eaf2f8" />
        <motion.g
          animate={{ scale: [0.7, 1, 1, 0.7], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.25, 0.85, 1] }}
          style={{ transformOrigin: '474px 263px' }}
        >
          <circle cx="474" cy="263" r="6" fill={CYAN} />
          <path d="M471 263 l2 2 l4 -4.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
        <rect x="484" y="260" width="34" height="5" rx="2.5" fill={NAVY} opacity="0.25" />
      </g>

      {/* ---------- Selo flutuante "Acesso liberado" ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="392" y="120" width="150" height="46" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="416" cy="143" r="13" fill={NAVY} />
        <path d="M410 143 l4 4 l8 -8.5" stroke={CYAN} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="436" y="132" width="86" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="436" y="147" width="60" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="150" cy="220" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="540" cy="0" y="300" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [300, 288, 300], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '546px 306px' }}
      />
    </motion.svg>
  )
}
