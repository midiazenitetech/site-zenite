import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do Avant RH: colaboradora
// registrando o ponto no terminal facial, o registro subindo para a nuvem
// (com relógio) e virando espelho de ponto pronto para a folha.
// Mesma linguagem das demais. Paleta: navy #213057 · petróleo #014171 ·
// ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

export default function AvantRhIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do Avant RH: colaboradora registrando o ponto por reconhecimento facial e o registro virando espelho de ponto na nuvem"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="120" cy="146" r="80" fill={CYAN} opacity="0.13" />
      <circle cx="494" cy="330" r="36" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={70 + c * 13} cy={318 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Terminal de ponto facial (totem) ---------- */}
      <g>
        {/* haste e base */}
        <rect x="182" y="298" width="12" height="76" rx="6" fill={NAVY_DK} />
        <rect x="164" y="366" width="48" height="8" rx="4" fill={NAVY_DK} />
        {/* corpo do terminal */}
        <rect x="150" y="180" width="78" height="122" rx="14" fill={NAVY} />
        {/* tela com o rosto reconhecido */}
        <rect x="158" y="188" width="62" height="86" rx="10" fill={NAVY_DK} />
        <circle cx="189" cy="218" r="11" fill="#eaf2f8" />
        <path d="M170 262 q0 -16 19 -16 q19 0 19 16 z" fill="#eaf2f8" />
        {/* cantoneiras de scan */}
        <g stroke={CYAN} strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M165 198 h8 M165 198 v8" />
          <path d="M213 198 h-8 M213 198 v8" />
          <path d="M165 264 h8 M165 264 v-8" />
          <path d="M213 264 h-8 M213 264 v-8" />
        </g>
        {/* linha de scan varrendo o rosto */}
        <motion.rect
          x="162" width="54" height="3" rx="1.5" fill={CYAN}
          style={{ boxShadow: '0 0 10px 1px rgba(80,192,219,0.7)' }}
          initial={{ y: 196 }}
          animate={{ y: [196, 262, 196] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* display com o horário do registro */}
        <rect x="163" y="280" width="52" height="15" rx="4" fill="#0f1830" />
        <motion.text
          x="189" y="291.5" textAnchor="middle" fontSize="11" fontWeight="700" fill={CYAN} fontFamily="ui-monospace, monospace"
          animate={{ opacity: [1, 0.45, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          07:58
        </motion.text>
        {/* LED de confirmação */}
        <motion.circle
          cx="222" cy="188" r="5" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Colaboradora em frente ao terminal (espelhada, olhando p/ ele) ---------- */}
      <g transform="translate(760,0) scale(-1,1)">
        <ellipse cx="480" cy="374" rx="34" ry="7" fill={NAVY} opacity="0.1" />
        <rect x="468" y="312" width="13" height="62" rx="6.5" fill={NAVY_DK} />
        <rect x="483" y="314" width="13" height="60" rx="6.5" fill={NAVY} />
        <path d="M466 372 q-5 2 -5 5 h18 v-5 z" fill="#0f1830" />
        <path d="M495 374 q7 0 10 3 v1 h-18 v-4 z" fill="#0f1830" />
        <path d="M462 246 q0 -8 19 -8 q19 0 19 8 l-3 62 q0 8 -16 8 q-16 0 -16 -8 z" fill="#0a5f93" />
        {/* braço segurando o crachá/celular */}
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

      {/* ---------- Nuvem (plataforma de jornada, com relógio) ---------- */}
      <g>
        <circle cx="330" cy="112" r="26" fill={NAVY} />
        <circle cx="366" cy="98" r="33" fill={NAVY} />
        <circle cx="402" cy="114" r="25" fill={NAVY} />
        <rect x="328" y="110" width="78" height="29" rx="14.5" fill={NAVY} />
        {/* relógio dentro da nuvem */}
        <circle cx="366" cy="110" r="14" fill="#eaf2f8" />
        <motion.g
          stroke={PETROL} strokeWidth="2.5" strokeLinecap="round"
          style={{ transformOrigin: '366px 110px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        >
          <line x1="366" y1="110" x2="366" y2="101" />
        </motion.g>
        <line x1="366" y1="110" x2="373" y2="110" stroke={CYAN} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="366" cy="110" r="2" fill={NAVY} />
        <motion.circle
          cx="388" cy="122" r="3" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>

      {/* ---------- Trilhas: terminal → nuvem → espelho de ponto ---------- */}
      <g stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55">
        <path d="M212 172 C 250 124 292 106 330 104" fill="none" />
        <path d="M402 138 C 428 168 448 192 462 218" fill="none" />
      </g>
      <motion.circle cx="214" cy="170"
        r="3.5" fill={CYAN}
        animate={{ cx: [214, 328], cy: [170, 105], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle cx="404" cy="140"
        r="3.5" fill={CYAN}
        animate={{ cx: [404, 460], cy: [140, 216], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
      />

      {/* ---------- Selo flutuante: espelho de ponto pronto ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="396" y="224" width="152" height="56" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <motion.circle
          cx="420" cy="252" r="13" fill={NAVY}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '420px 252px' }}
        />
        <path d="M414 252 l4 4 l8 -8" stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="442" y="238" width="88" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="442" y="252" width="58" height="6" rx="3" fill={NAVY} opacity="0.28" />
        <rect x="442" y="263" width="72" height="6" rx="3" fill={NAVY} opacity="0.18" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="300" cy="186" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="512" y="112" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [112, 100, 112], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '518px 118px' }}
      />
    </motion.svg>
  )
}
