import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do GuardIA Escolas: o aluno de
// mochila é reconhecido pelo totem facial na portaria e o responsável recebe
// a notificação de chegada no celular. Mesma linguagem da HeroIllustration.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function EscolasIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do aluno sendo reconhecido pelo totem facial na portaria da escola enquanto o responsável recebe a notificação de chegada no celular"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="120" cy="140" r="82" fill={CYAN} opacity="0.14" />
      <circle cx="492" cy="330" r="38" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={92 + c * 13} cy={318 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      {/* chão */}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Totem de reconhecimento facial ---------- */}
      <g>
        {/* haste + base */}
        <rect x="255" y="238" width="16" height="134" rx="7" fill={PETROL} />
        <rect x="233" y="364" width="60" height="10" rx="5" fill={NAVY} opacity="0.55" />
        {/* corpo do leitor */}
        <rect x="216" y="118" width="94" height="128" rx="16" fill={NAVY} />
        <circle cx="263" cy="130" r="2.6" fill={CYAN} />
        {/* tela com o rosto reconhecido */}
        <rect x="226" y="140" width="74" height="92" rx="10" fill="#ffffff" />
        <circle cx="263" cy="172" r="14" fill={SKIN} />
        <path d="M249 171 a14 14 0 0 1 28 -1 q-7 -7 -14 -7 q-7 0 -14 8 z" fill={NAVY} />
        <path d="M245 214 q0 -16 18 -16 q18 0 18 16 z" fill={PETROL} />
        {/* cantoneiras de scan */}
        <path d="M233 149 v-6 q0 -3 3 -3 h6" stroke={CYAN} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M293 149 v-6 q0 -3 -3 -3 h-6" stroke={CYAN} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M233 223 v6 q0 3 3 3 h6" stroke={CYAN} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M293 223 v6 q0 3 -3 3 h-6" stroke={CYAN} strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* linha de scan percorrendo a tela */}
        <motion.rect
          x="230"
          width="66"
          height="4"
          rx="2"
          fill={CYAN}
          style={{ filter: 'drop-shadow(0 0 6px rgba(80,192,219,0.8))' }}
          initial={{ y: 146 }}
          animate={{ y: [146, 222, 146] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Aluno com mochila (em frente ao totem) ---------- */}
      <g>
        <ellipse cx="160" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.1" />
        {/* pernas */}
        <rect x="148" y="330" width="13" height="46" rx="6.5" fill={NAVY_DK} />
        <rect x="163" y="332" width="13" height="44" rx="6.5" fill={NAVY} />
        {/* sapatos */}
        <path d="M146 374 q-5 2 -5 5 h18 v-5 z" fill="#0f1830" />
        <path d="M175 376 q7 0 10 3 v1 h-18 v-4 z" fill="#0f1830" />
        {/* mochila (nas costas, à esquerda) */}
        <rect x="130" y="282" width="22" height="34" rx="9" fill={PETROL} />
        {/* corpo / camiseta */}
        <path d="M140 278 q0 -7 17 -7 q17 0 17 7 l-3 50 q0 7 -14 7 q-14 0 -14 -7 z" fill="#0a5f93" />
        {/* braço apontado para o totem */}
        <path d="M170 282 q6 1 6 8 l-2 32 q0 5 -5 5 q-5 0 -5 -5 l1 -34 z" fill="#013a63" />
        <circle cx="169" cy="328" r="5" fill={SKIN} />
        {/* pescoço + cabeça (olhando para o leitor) */}
        <rect x="151" y="258" width="11" height="14" rx="4" fill={SKIN_DK} />
        <circle cx="157" cy="248" r="15" fill={SKIN} />
        <path d="M142 247 a15 15 0 0 1 30 -1 q-8 -7 -15 -7 q-8 0 -15 8 z" fill={NAVY} />
        <circle cx="165" cy="248" r="1.6" fill={NAVY} />
      </g>

      {/* feixe de reconhecimento: totem → rosto do aluno */}
      <motion.g
        stroke={CYAN}
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ opacity: [0.15, 0.8, 0.15] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <line x1="216" y1="168" x2="175" y2="242" />
        <line x1="216" y1="188" x2="175" y2="252" />
      </motion.g>

      {/* ---------- Responsável com celular (recebendo o aviso) ---------- */}
      <g>
        <ellipse cx="468" cy="374" rx="36" ry="7" fill={NAVY} opacity="0.1" />
        {/* pernas */}
        <rect x="456" y="308" width="14" height="66" rx="7" fill={NAVY_DK} />
        <rect x="472" y="310" width="14" height="64" rx="7" fill={NAVY} />
        {/* sapatos */}
        <path d="M454 372 q-6 2 -6 6 h20 v-6 z" fill="#0f1830" />
        <path d="M486 374 q8 0 11 4 v2 h-20 v-6 z" fill="#0f1830" />
        {/* corpo */}
        <path d="M450 240 q0 -8 19 -8 q19 0 19 8 l-3 64 q0 8 -16 8 q-16 0 -16 -8 z" fill={NAVY} />
        {/* braço com celular */}
        <path d="M452 248 q-8 2 -10 10 l-8 26 q-2 6 4 8 q5 2 7 -4 l10 -30 z" fill={NAVY_DK} />
        <circle cx="437" cy="290" r="6" fill={SKIN} />
        {/* celular */}
        <rect x="420" y="270" width="20" height="32" rx="5" fill={NAVY_DK} />
        <rect x="423" y="274" width="14" height="24" rx="3" fill="#ffffff" />
        <motion.g
          animate={{ scale: [0.75, 1, 1, 0.75], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.25, 0.85, 1] }}
          style={{ transformOrigin: '430px 286px' }}
        >
          <circle cx="430" cy="286" r="6" fill={CYAN} />
          <path d="M427 286 l2 2 l4 -4.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
        {/* pescoço + cabeça */}
        <rect x="463" y="218" width="12" height="16" rx="4" fill={SKIN_DK} />
        <circle cx="470" cy="208" r="16" fill={SKIN} />
        <path d="M454 207 a16 16 0 0 1 32 -1 q-9 -8 -16 -8 q-9 0 -16 9 z" fill={NAVY_DK} />
        <circle cx="478" cy="208" r="1.7" fill={NAVY} />
      </g>

      {/* ---------- Sinal do totem até o celular ---------- */}
      <line x1="312" y1="166" x2="418" y2="268" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.6" />
      <motion.circle cx="316" cy="170"
        r="3.5"
        fill={CYAN}
        animate={{ cx: [316, 414], cy: [170, 264], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ---------- Selo flutuante "chegou às 7:12" ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="366" y="96" width="164" height="46" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="390" cy="119" r="13" fill={NAVY} />
        <path d="M384 119 l4 4 l8 -8.5" stroke={CYAN} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="410" y="108" width="100" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="410" y="123" width="64" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="350" cy="320" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="72" y="230" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [230, 218, 230], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '78px 236px' }}
      />
    </motion.svg>
  )
}
