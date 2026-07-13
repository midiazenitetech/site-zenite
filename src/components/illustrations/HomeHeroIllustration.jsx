import { motion } from 'framer-motion'

// Ilustração-assinatura da Home: um edifício em CORTE — o "ambiente do dia a dia"
// que a Zênite cuida — com três andares ILUMINADOS que mostram, sem texto, os três
// verbos do título em ação: SIMPLIFICA (topo: painel de gestão + energia), CONECTA
// (meio: atendimento/conversa) e PROTEGE (térreo: portaria com reconhecimento
// facial e acesso liberado). Uma espinha de dados vertical (a plataforma única)
// sobe unindo os andares até a nuvem Zênite. Linguagem flat das demais. SEM degradê.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const ROOM = '#e9f2fa' // interior iluminado do andar
const FLOOR = '#d2e0ef' // sombra de piso dentro do andar

// Nós da espinha de dados (um por andar) — pulsam em sequência.
const SPINE_NODES = [
  { cy: 152, delay: 0 },
  { cy: 231, delay: 0.5 },
  { cy: 318, delay: 1 },
]

export default function HomeHeroIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração de um edifício em corte com três andares integrados: um painel de gestão de energia no topo, atendimento e comunicação no meio, e uma portaria com reconhecimento facial e acesso liberado no térreo, todos conectados a uma plataforma na nuvem"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="486" cy="150" r="80" fill={CYAN} opacity="0.12" />
      <circle cx="96" cy="336" r="34" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={62 + c * 13} cy={96 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Edifício em corte ---------- */}
      <g>
        {/* base / calçada */}
        <rect x="132" y="366" width="224" height="8" rx="4" fill="#c2d3e6" />
        {/* corpo e miolo (estrutura escura que emoldura os andares) */}
        <rect x="146" y="104" width="196" height="266" rx="14" fill={NAVY} />
        <rect x="154" y="112" width="180" height="250" rx="9" fill={NAVY_DK} />
        {/* platibanda / topo do prédio */}
        <rect x="140" y="96" width="208" height="12" rx="6" fill={PETROL} />

        {/* andares iluminados */}
        <rect x="188" y="120" width="144" height="64" rx="5" fill={ROOM} />
        <rect x="188" y="194" width="144" height="74" rx="5" fill={ROOM} />
        <rect x="188" y="278" width="144" height="80" rx="5" fill={ROOM} />
        {/* sombra de piso em cada andar */}
        <rect x="188" y="181" width="144" height="3" fill={FLOOR} />
        <rect x="188" y="265" width="144" height="3" fill={FLOOR} />
        <rect x="188" y="355" width="144" height="3" fill={FLOOR} />
        {/* lajes entre andares */}
        <rect x="154" y="186" width="180" height="6" fill={PETROL} />
        <rect x="154" y="270" width="180" height="6" fill={PETROL} />

        {/* duto técnico (espinha de dados) encostado à esquerda interna */}
        <rect x="158" y="112" width="26" height="250" rx="4" fill="#1b2a4a" />

        {/* ======== ANDAR TOPO — SIMPLIFICA / GERE ======== */}
        {/* painel de gestão na parede */}
        <rect x="248" y="128" width="66" height="42" rx="5" fill={NAVY} />
        <rect x="253" y="133" width="56" height="32" rx="3" fill="#0f1830" />
        {/* gráfico de barras */}
        <rect x="262" y="155" width="8" height="9" rx="1.5" fill={CYAN} opacity="0.8" />
        <motion.rect
          x="274" width="8" rx="1.5" fill={CYAN}
          initial={{ y: 149, height: 15 }}
          animate={{ y: [149, 145, 149], height: [15, 19, 15] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="286" y="143" width="8" height="21" rx="1.5" fill={CYAN} />
        {/* raio de energia */}
        <motion.path
          d="M224 136 l-10 16 h8 l-5 13 13 -18 h-8 z" fill={PETROL}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ======== ANDAR MEIO — CONECTA ======== */}
        {/* pessoa */}
        <path d="M202 264 q0 -21 12 -21 q12 0 12 21 z" fill={PETROL} />
        <circle cx="214" cy="224" r="9.5" fill={SKIN} />
        <path d="M204 223 a10 10 0 0 1 20 -1 q-5 -6 -10 -6 q-5 0 -10 7 z" fill={NAVY_DK} />
        {/* balão recebido */}
        <motion.g
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '281px 226px' }}
        >
          <rect x="248" y="208" width="66" height="36" rx="10" fill="#ffffff" stroke="#c7d6e8" strokeWidth="1.5" />
          <path d="M254 244 l0 10 l12 -8 z" fill="#ffffff" stroke="#c7d6e8" strokeWidth="1.5" />
          <rect x="256" y="218" width="46" height="5" rx="2.5" fill={NAVY} opacity="0.8" />
          <rect x="256" y="229" width="30" height="5" rx="2.5" fill={NAVY} opacity="0.28" />
        </motion.g>
        {/* balão de resposta (ciano) com "digitando" */}
        <g>
          <rect x="230" y="246" width="34" height="18" rx="9" fill={CYAN} />
          <path d="M258 264 l-2 8 8 -6 z" fill={CYAN} />
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={i} cx={240 + i * 8} cy="255" r="2.4" fill="#ffffff"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
            />
          ))}
        </g>

        {/* ======== ANDAR TÉRREO — PROTEGE (portaria) ======== */}
        {/* porta de vidro (entrada) */}
        <rect x="298" y="292" width="28" height="66" rx="3" fill="#c3d8ec" stroke={NAVY} strokeWidth="2" />
        <line x1="312" y1="294" x2="312" y2="356" stroke={NAVY} strokeWidth="1.6" opacity="0.6" />
        <rect x="305" y="322" width="3" height="12" rx="1.5" fill={NAVY} opacity="0.6" />
        {/* leitor de acesso na lateral da porta */}
        <rect x="284" y="308" width="10" height="44" rx="2.5" fill={NAVY} />
        <rect x="286" y="313" width="6" height="13" rx="2" fill={CYAN} opacity="0.5" />
        <motion.circle
          cx="289" cy="319" r="2.4" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* pessoa entrando */}
        <path d="M218 356 q0 -22 12 -22 q12 0 12 22 z" fill={PETROL} />
        <circle cx="230" cy="315" r="9.5" fill={SKIN} />
        <path d="M220 314 a10 10 0 0 1 20 -1 q-5 -6 -10 -6 q-5 0 -10 7 z" fill={NAVY_DK} />
        {/* moldura de reconhecimento facial (cantos) */}
        <motion.g
          stroke={CYAN} strokeWidth="2.4" fill="none" strokeLinecap="round"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M217 307 v-6 h6" />
          <path d="M243 307 v-6 h-6" />
          <path d="M217 323 v6 h6" />
          <path d="M243 323 v6 h-6" />
        </motion.g>
        {/* selo "liberado" acima do leitor */}
        <circle cx="289" cy="300" r="7" fill={NAVY} />
        <path d="M285.5 300 l2.5 2.5 l5 -5.5" stroke={CYAN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* espinha de dados: linha tracejada + nós pulsando (por cima das lajes) */}
        <line x1="171" y1="118" x2="171" y2="356" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.65" />
        {SPINE_NODES.map((n) => (
          <motion.circle
            key={n.cy} cx="171" cy={n.cy} r="4" fill={CYAN}
            animate={{ opacity: [0.35, 1, 0.35], scale: [1, 1.25, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: n.delay }}
            style={{ transformOrigin: `171px ${n.cy}px` }}
          />
        ))}
        {/* bolinha de dados subindo pela espinha (translate p/ evitar cx/cy) */}
        <motion.g
          animate={{ y: [0, -238], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="171" cy="356" r="3.2" fill="#ffffff" />
        </motion.g>

        {/* antena no topo (link com a nuvem) */}
        <rect x="232" y="80" width="5" height="18" rx="2.5" fill={PETROL} />
        <motion.circle
          cx="234.5" cy="76" r="4" fill={CYAN}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.g
          stroke={CYAN} strokeWidth="2.6" fill="none" strokeLinecap="round"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M244 72 q8 4 8 14" />
          <path d="M225 72 q-8 4 -8 14" />
        </motion.g>
      </g>

      {/* ---------- Nuvem (plataforma Zênite) ---------- */}
      <g>
        <circle cx="432" cy="124" r="22" fill={NAVY} />
        <circle cx="464" cy="108" r="28" fill={NAVY} />
        <circle cx="496" cy="124" r="21" fill={NAVY} />
        <rect x="430" y="122" width="68" height="26" rx="13" fill={NAVY} />
        {/* núcleo da plataforma */}
        <motion.circle
          cx="464" cy="120" r="9" fill={CYAN}
          animate={{ opacity: [0.55, 1, 0.55], scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '464px 120px' }}
        />
        <circle cx="464" cy="120" r="4" fill="#eaf2f8" />
      </g>

      {/* ---------- Trilha: antena → nuvem ---------- */}
      <path d="M240 76 C 310 54 388 92 436 114" stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" fill="none" opacity="0.55" />
      <motion.g
        animate={{ x: [0, 196], y: [0, 38], opacity: [0, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="240" cy="76" r="3.5" fill={CYAN} />
      </motion.g>

      {/* ---------- Selo flutuante: tudo integrado ---------- */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="378" y="248" width="152" height="56" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <motion.circle
          cx="402" cy="276" r="13" fill={NAVY}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '402px 276px' }}
        />
        <path d="M396 276 l4 4 l8 -8" stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="424" y="262" width="88" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="424" y="276" width="58" height="6" rx="3" fill={NAVY} opacity="0.28" />
        <rect x="424" y="287" width="72" height="6" rx="3" fill={NAVY} opacity="0.18" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="106" cy="160" r="5" fill={CYAN}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="98" y="298" width="12" height="12" rx="3" fill={PETROL} opacity="0.5"
        animate={{ y: [298, 286, 298], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '104px 304px' }}
      />
    </motion.svg>
  )
}
