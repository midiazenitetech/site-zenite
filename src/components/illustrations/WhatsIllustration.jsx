import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) do WhatsApp com IA: o cliente envia a
// mensagem pelo celular, a ZIPY IA (chip com faísca) responde na hora no
// telefone da empresa e a venda é confirmada. Mesma linguagem das demais.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function WhatsIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do cliente conversando no WhatsApp enquanto a ZIPY IA responde na hora pelo telefone oficial da empresa"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="478" cy="140" r="84" fill={CYAN} opacity="0.13" />
      <circle cx="108" cy="330" r="36" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={492 + c * 13} cy={318 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      {/* chão */}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Celular da empresa (grande, com o chat da ZIPY) ---------- */}
      <g>
        <rect x="330" y="120" width="150" height="252" rx="22" fill={NAVY} />
        <rect x="340" y="132" width="130" height="228" rx="14" fill="#ffffff" />
        {/* cabeçalho do chat */}
        <rect x="340" y="132" width="130" height="34" rx="14" fill={PETROL} />
        <rect x="340" y="152" width="130" height="14" fill={PETROL} />
        <circle cx="358" cy="149" r="8" fill="#ffffff" opacity="0.9" />
        <rect x="372" y="143" width="56" height="6" rx="3" fill="#ffffff" opacity="0.9" />
        <rect x="372" y="153" width="34" height="4.5" rx="2.25" fill={CYAN} />
        {/* bolha do cliente */}
        <rect x="348" y="176" width="80" height="22" rx="9" fill={NAVY} opacity="0.09" />
        <rect x="355" y="182" width="52" height="6" rx="3" fill={NAVY} opacity="0.32" />
        {/* bolha da ZIPY IA (pulsa) */}
        <motion.g
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="360" y="206" width="102" height="30" rx="10" fill={CYAN} opacity="0.25" />
          <rect x="360" y="206" width="102" height="30" rx="10" fill="none" stroke={CYAN} strokeWidth="1.8" />
          <rect x="368" y="213" width="66" height="6" rx="3" fill={PETROL} />
          <rect x="368" y="224" width="44" height="5" rx="2.5" fill={PETROL} opacity="0.5" />
          <path d="M446 216 l4 4 l8 -8" stroke={PETROL} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
        {/* segunda bolha do cliente */}
        <rect x="348" y="246" width="64" height="20" rx="9" fill={NAVY} opacity="0.09" />
        <rect x="355" y="252" width="40" height="6" rx="3" fill={NAVY} opacity="0.32" />
        {/* digitando… (três pontos animados) */}
        <rect x="360" y="276" width="58" height="22" rx="10" fill={CYAN} opacity="0.16" />
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={378 + i * 12}
            cy="287"
            r="3"
            fill={PETROL}
            animate={{ opacity: [0.25, 1, 0.25], cy: [288, 285, 288] }}
            transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
          />
        ))}
        {/* barra de digitação */}
        <rect x="348" y="330" width="94" height="18" rx="9" fill={NAVY} opacity="0.08" />
        <circle cx="456" cy="339" r="10" fill={PETROL} />
        <path d="M452 339 h8 M456 335 l4 4 -4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* ---------- Chip da ZIPY IA (flutuando sobre o celular) ---------- */}
      <motion.g
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="452" y="86" width="58" height="58" rx="16" fill={NAVY} />
        <rect x="464" y="98" width="34" height="34" rx="9" fill="none" stroke={CYAN} strokeWidth="2.5" />
        <circle cx="481" cy="115" r="7" fill={CYAN} />
        {/* pernas do chip */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={464 + i * 12} y="78" width="4" height="8" rx="2" fill={PETROL} />
            <rect x={464 + i * 12} y="144" width="4" height="8" rx="2" fill={PETROL} />
          </g>
        ))}
        {/* faísca */}
        <motion.path
          d="M523 96 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z"
          fill={CYAN}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '523px 106px' }}
        />
      </motion.g>
      {/* conexão chip → celular */}
      <line x1="470" y1="148" x2="440" y2="200" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.6" />

      {/* ---------- Cliente com celular (enviando a mensagem) ---------- */}
      <g>
        <ellipse cx="165" cy="374" rx="36" ry="7" fill={NAVY} opacity="0.1" />
        {/* pernas */}
        <rect x="153" y="308" width="14" height="66" rx="7" fill={NAVY_DK} />
        <rect x="169" y="310" width="14" height="64" rx="7" fill={NAVY} />
        {/* sapatos */}
        <path d="M151 372 q-6 2 -6 6 h20 v-6 z" fill="#0f1830" />
        <path d="M183 374 q8 0 11 4 v2 h-20 v-6 z" fill="#0f1830" />
        {/* corpo */}
        <path d="M147 240 q0 -8 19 -8 q19 0 19 8 l-3 64 q0 8 -16 8 q-16 0 -16 -8 z" fill="#0a5f93" />
        {/* braço com celular (erguido) */}
        <path d="M183 248 q8 2 10 10 l8 26 q2 6 -4 8 q-5 2 -7 -4 l-10 -30 z" fill="#013a63" />
        <circle cx="198" cy="290" r="6" fill={SKIN} />
        {/* celular do cliente */}
        <rect x="196" y="268" width="20" height="32" rx="5" fill={NAVY_DK} />
        <rect x="199" y="272" width="14" height="24" rx="3" fill="#ffffff" />
        <rect x="201" y="276" width="10" height="4" rx="2" fill={CYAN} opacity="0.7" />
        <rect x="201" y="283" width="7" height="3.5" rx="1.75" fill={NAVY} opacity="0.25" />
        {/* pescoço + cabeça */}
        <rect x="160" y="218" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="167" cy="208" r="16" fill={SKIN} />
        <path d="M151 207 a16 16 0 0 1 32 -1 q-9 -8 -16 -8 q-9 0 -16 9 z" fill={NAVY} />
        <circle cx="175" cy="208" r="1.7" fill={NAVY} />
      </g>

      {/* ---------- Mensagem viajando: cliente → empresa ---------- */}
      <line x1="222" y1="272" x2="326" y2="212" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.6" />
      <motion.g
        animate={{ x: [0, 100], y: [0, -58], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="216" y="260" width="26" height="18" rx="7" fill={PETROL} />
        <path d="M222 268 h14 M222 272 h9" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </motion.g>

      {/* ---------- Selo flutuante "venda confirmada" ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="72" y="96" width="158" height="46" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="96" cy="119" r="13" fill={NAVY} />
        <path d="M90 119 l4 4 l8 -8.5" stroke={CYAN} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="116" y="108" width="94" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="116" y="123" width="58" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="286" cy="330" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="60" y="230" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [230, 218, 230], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '66px 236px' }}
      />
    </motion.svg>
  )
}
