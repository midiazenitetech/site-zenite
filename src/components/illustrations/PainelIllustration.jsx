import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do Painel de Chamada: o painel na
// parede da escola chama um aluno, a criança de mochila segue para a saída e o
// responsável acompanha pelo aplicativo. Mesma linguagem da HeroIllustration.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function PainelIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do painel de chamada escolar chamando um aluno enquanto o responsável acompanha pelo aplicativo"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="480" cy="140" r="88" fill={CYAN} opacity="0.14" />
      <circle cx="112" cy="330" r="38" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={492 + c * 13} cy={318 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      {/* chão */}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Painel de chamada (TV na parede) ---------- */}
      <g>
        {/* suporte / parede */}
        <rect x="96" y="96" width="14" height="34" rx="4" fill={PETROL} opacity="0.4" />
        <rect x="238" y="96" width="14" height="34" rx="4" fill={PETROL} opacity="0.4" />
        {/* moldura da TV */}
        <rect x="72" y="108" width="206" height="140" rx="14" fill={NAVY} />
        <circle cx="175" cy="118" r="2.6" fill={CYAN} />
        {/* tela */}
        <rect x="84" y="126" width="182" height="110" rx="9" fill="#ffffff" />
        {/* cabeçalho da fila */}
        <rect x="92" y="134" width="76" height="10" rx="5" fill={PETROL} opacity="0.85" />
        {/* linha chamada em destaque (pulsa) */}
        <motion.g
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="92" y="152" width="166" height="26" rx="7" fill={CYAN} opacity="0.22" />
          <rect x="92" y="152" width="166" height="26" rx="7" fill="none" stroke={CYAN} strokeWidth="2" />
          <circle cx="108" cy="165" r="8" fill={NAVY} />
          <path d="M104 173 q4 -5 8 0" stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="124" y="158" width="92" height="7" rx="3.5" fill={NAVY} />
          <rect x="124" y="169" width="56" height="5" rx="2.5" fill={NAVY} opacity="0.35" />
          <path d="M236 160 l4 4 l8 -8" stroke={CYAN} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
        {/* linhas seguintes (aguardando) */}
        <rect x="92" y="186" width="166" height="18" rx="6" fill={NAVY} opacity="0.07" />
        <rect x="100" y="191" width="70" height="7" rx="3.5" fill={NAVY} opacity="0.25" />
        <rect x="92" y="210" width="166" height="18" rx="6" fill={NAVY} opacity="0.05" />
        <rect x="100" y="215" width="52" height="7" rx="3.5" fill={NAVY} opacity="0.18" />
        {/* ondas de som da chamada */}
        <motion.g
          stroke={CYAN}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M292 158 q10 20 0 40" />
          <path d="M304 148 q16 30 0 60" />
        </motion.g>
      </g>

      {/* ---------- Criança com mochila (indo para a saída) ---------- */}
      <g>
        <ellipse cx="330" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.1" />
        {/* pernas */}
        <rect x="318" y="330" width="13" height="46" rx="6.5" fill={NAVY_DK} />
        <rect x="333" y="332" width="13" height="44" rx="6.5" fill={NAVY} />
        {/* sapatos */}
        <path d="M316 374 q-5 2 -5 5 h18 v-5 z" fill="#0f1830" />
        <path d="M345 376 q7 0 10 3 v1 h-18 v-4 z" fill="#0f1830" />
        {/* mochila */}
        <rect x="306" y="282" width="22" height="34" rx="9" fill={PETROL} />
        {/* corpo / camiseta */}
        <path d="M316 278 q0 -7 17 -7 q17 0 17 7 l-3 50 q0 7 -14 7 q-14 0 -14 -7 z" fill="#0a5f93" />
        {/* braço */}
        <path d="M346 282 q6 1 6 8 l-2 32 q0 5 -5 5 q-5 0 -5 -5 l1 -34 z" fill="#013a63" />
        <circle cx="345" cy="328" r="5" fill={SKIN} />
        {/* pescoço + cabeça */}
        <rect x="327" y="258" width="11" height="14" rx="4" fill={SKIN_DK} />
        <circle cx="333" cy="248" r="15" fill={SKIN} />
        <path d="M318 247 a15 15 0 0 1 30 -1 q-8 -7 -15 -7 q-8 0 -15 8 z" fill={NAVY} />
        <circle cx="341" cy="248" r="1.6" fill={NAVY} />
      </g>

      {/* ---------- Responsável com aplicativo ---------- */}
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
        {/* braço com celular (levantado em direção ao painel) */}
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

      {/* ---------- Sinal do app até o painel ---------- */}
      <line x1="418" y1="268" x2="292" y2="176" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.6" />
      <motion.circle cx="414" cy="265"
        r="3.5"
        fill={CYAN}
        animate={{ cx: [414, 296], cy: [265, 180], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ---------- Selo flutuante "solicitação recebida" ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="386" y="96" width="150" height="46" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <circle cx="410" cy="119" r="13" fill={NAVY} />
        <path d="M404 119 l4 4 l8 -8.5" stroke={CYAN} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="430" y="108" width="86" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="430" y="123" width="60" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="150" cy="300" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="540" y="300" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [300, 288, 300], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '546px 306px' }}
      />
    </motion.svg>
  )
}
