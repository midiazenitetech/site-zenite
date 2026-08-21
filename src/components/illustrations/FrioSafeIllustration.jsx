import { motion } from 'framer-motion'

// Ilustração vetorial (estilo flat) da cena do FrioSafe: o colaborador sai da
// câmara fria pelo leitor facial, o painel acompanha a permanência em curso e o
// registro vira relatório. Mesma linguagem das demais ilustrações.
// Paleta: navy #213057 · petróleo #014171 · ciano #50c0db · brand-50 #eaf2f8
//
// O semáforo real do produto usa verde/amarelo/vermelho/azul, mas o design
// system fixa a paleta das ilustrações em navy/petróleo/ciano: aqui o estado
// ativo é ciano e os inativos são navy esmaecido. O semáforo por cor é explicado
// na copy da seção "Como funciona".
//
// Todas as animações de `cx`/`cy` declaram `initial` — sem isso o Framer emite
// `<circle> attribute cx: Expected length, "undefined"` no console.

const NAVY = '#213057'
const NAVY_DK = '#18233f'
const PETROL = '#014171'
const CYAN = '#50c0db'
const SKIN = '#f2c9a8'
const SKIN_DK = '#e3b18c'

// Perímetro do anel de progresso (r = 30): 2πr ≈ 188.5
const RING = 188.5

export default function FrioSafeIllustration({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="Ilustração do FrioSafe: colaborador saindo da câmara fria pelo leitor facial, painel acompanhando o tempo de permanência e o registro virando relatório"
      className={`h-auto w-full ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Fundo / palco ---------- */}
      <rect x="34" y="54" width="532" height="356" rx="36" fill="#eaf2f8" />
      <circle cx="470" cy="150" r="80" fill={CYAN} opacity="0.13" />
      <circle cx="252" cy="110" r="26" fill="none" stroke={CYAN} strokeWidth="3" opacity="0.3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}-${c}`} cx={96 + c * 13} cy={84 + r * 13} r="2.1" fill={NAVY} opacity="0.12" />
        )),
      )}
      <rect x="60" y="372" width="480" height="6" rx="3" fill="#cfe0ef" />

      {/* ---------- Câmara fria com a porta aberta ---------- */}
      <g>
        {/* corpo / parede da câmara */}
        <rect x="70" y="158" width="150" height="214" rx="14" fill={NAVY} />
        <rect x="78" y="166" width="134" height="198" rx="10" fill={NAVY_DK} />
        {/* vão da porta aberta (o frio escapando) */}
        <rect x="90" y="180" width="76" height="172" rx="8" fill={PETROL} />
        <rect x="98" y="188" width="60" height="156" rx="6" fill="#012f52" />
        {/* puxador */}
        <rect x="155" y="250" width="6" height="34" rx="3" fill="#eaf2f8" opacity="0.85" />
        {/* prateleiras insinuadas no interior */}
        <rect x="104" y="214" width="48" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="104" y="266" width="48" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="104" y="318" width="48" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        {/* floco de neve na parede */}
        <g stroke={CYAN} strokeWidth="3" strokeLinecap="round" opacity="0.75">
          <line x1="189" y1="300" x2="189" y2="332" />
          <line x1="175" y1="308" x2="203" y2="324" />
          <line x1="203" y1="308" x2="175" y2="324" />
        </g>

        {/* leitor facial ao lado da porta: é ele que gera o evento */}
        <rect x="176" y="222" width="26" height="42" rx="6" fill={PETROL} />
        <rect x="180" y="227" width="18" height="26" rx="3" fill="#0f1830" />
        <circle cx="189" cy="235" r="3.5" fill={CYAN} opacity="0.85" />
        <path d="M183 248 q0 -6 6 -6 q6 0 6 6 z" fill={CYAN} opacity="0.5" />
        <motion.rect
          x="181"
          width="16"
          height="2.5"
          rx="1.25"
          fill={CYAN}
          initial={{ y: 229 }}
          animate={{ y: [229, 249, 229] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="189"
          cy="258"
          r="2.5"
          fill={CYAN}
          initial={{ opacity: 0.35 }}
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* vapor frio saindo pela porta aberta */}
        <motion.g
          fill="#ffffff"
          initial={{ y: 0, opacity: 0.28 }}
          animate={{ y: [0, -7, 0], opacity: [0.22, 0.5, 0.22] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="122" cy="366" r="8" />
          <circle cx="140" cy="372" r="5.5" />
          <circle cx="106" cy="373" r="4.5" />
        </motion.g>
      </g>

      {/* ---------- Colaborador saindo da câmara ---------- */}
      <g>
        <ellipse cx="292" cy="374" rx="30" ry="6.5" fill={NAVY} opacity="0.1" />
        {/* pernas e calçados */}
        <rect x="279" y="310" width="13" height="62" rx="6.5" fill={NAVY_DK} />
        <rect x="295" y="312" width="13" height="60" rx="6.5" fill={NAVY} />
        <path d="M277 372 q-6 2 -6 5 h21 v-5 z" fill="#0f1830" />
        <path d="M307 374 q7 0 10 3 v1 h-19 v-4 z" fill="#0f1830" />
        {/* jaqueta térmica com faixa refletiva */}
        <path d="M270 258 q0 -14 22 -14 q22 0 22 14 l-3 56 q0 9 -19 9 q-19 0 -19 -9 z" fill="#0a5f93" />
        <rect x="271" y="288" width="42" height="5" rx="2.5" fill="#cfe0ef" opacity="0.6" />
        {/* braço junto ao corpo */}
        <path d="M272 262 q-8 4 -8 11 l-1 26 q0 6 6 6 q6 0 7 -6 l3 -32 z" fill="#013a63" />
        <circle cx="269" cy="306" r="5.5" fill={SKIN} />
        {/* cabeça com touca (uniforme de câmara fria) */}
        <rect x="286" y="238" width="12" height="14" rx="4" fill={SKIN_DK} />
        <circle cx="292" cy="226" r="15" fill={SKIN} />
        <path d="M277 222 q0 -17 15 -17 q15 0 15 17 z" fill={NAVY_DK} />
        <rect x="275" y="219" width="34" height="6" rx="3" fill={NAVY} />
        <circle cx="300" cy="228" r="1.7" fill={NAVY} />
      </g>

      {/* ---------- Painel: permanência em curso ---------- */}
      <g>
        <rect x="330" y="112" width="200" height="140" rx="12" fill={NAVY} />
        <rect x="340" y="122" width="180" height="120" rx="8" fill="#0f1830" />
        <rect x="422" y="252" width="16" height="8" fill={NAVY_DK} />

        {/* anel de progresso da permanência */}
        <circle cx="386" cy="176" r="30" stroke="#1e2b4d" strokeWidth="8" fill="none" />
        <motion.circle
          cx="386"
          cy="176"
          r="30"
          stroke={CYAN}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={RING}
          transform="rotate(-90 386 176)"
          initial={{ strokeDashoffset: RING }}
          animate={{ strokeDashoffset: [RING, 56, RING] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.text
          x="386"
          y="178"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill={CYAN}
          fontFamily="ui-monospace, monospace"
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          72
        </motion.text>
        <text x="386" y="192" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={CYAN} opacity="0.7" letterSpacing="1">
          MIN
        </text>

        {/* estados de exposição: o ativo em ciano, os demais esmaecidos */}
        {[0, 1, 2, 3].map((i) => {
          const ativo = i === 1
          const y = 142 + i * 24
          return (
            <g key={i}>
              {ativo ? (
                <motion.circle
                  cx="436"
                  cy={y}
                  r="6"
                  fill={CYAN}
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              ) : (
                <circle cx="436" cy={y} r="6" fill="#2a3a63" />
              )}
              <rect
                x="450"
                y={y - 4}
                width={ativo ? 58 : 44}
                height="8"
                rx="4"
                fill="#ffffff"
                opacity={ativo ? 0.35 : 0.12}
              />
            </g>
          )
        })}
      </g>

      {/* ---------- Trilhas: leitor → painel → relatório ---------- */}
      <g stroke={CYAN} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity="0.55">
        <path d="M206 230 C 252 198 292 162 334 158" fill="none" />
        <path d="M430 262 C 430 282 420 300 404 310" fill="none" />
      </g>
      <motion.circle
        r="3.5"
        fill={CYAN}
        initial={{ cx: 206, cy: 230, opacity: 0 }}
        animate={{ cx: [206, 334], cy: [230, 158], opacity: [0, 1, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        r="3.5"
        fill={CYAN}
        initial={{ cx: 430, cy: 262, opacity: 0 }}
        animate={{ cx: [430, 404], cy: [262, 310], opacity: [0, 1, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.95 }}
      />

      {/* ---------- Selo flutuante: pausa térmica registrada ---------- */}
      <motion.g
        initial={{ y: 0 }}
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="336" y="292" width="170" height="54" rx="14" fill="#ffffff" stroke="#e2e8f2" strokeWidth="1.5" />
        <motion.circle
          cx="362"
          cy="319"
          r="13"
          fill={NAVY}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '362px 319px' }}
        />
        {/* relógio: a pausa térmica em contagem */}
        <circle cx="362" cy="319" r="7" stroke={CYAN} strokeWidth="2" fill="none" />
        <path d="M362 314.5 v5 h3.5" stroke={CYAN} strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="384" y="306" width="100" height="7" rx="3.5" fill={NAVY} opacity="0.85" />
        <rect x="384" y="320" width="64" height="6" rx="3" fill={NAVY} opacity="0.28" />
      </motion.g>

      {/* acentos flutuantes */}
      <motion.circle
        cx="248"
        cy="326"
        r="5"
        fill={CYAN}
        initial={{ y: 0, opacity: 0.5 }}
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="64"
        y="104"
        width="12"
        height="12"
        rx="3"
        fill={PETROL}
        opacity="0.5"
        initial={{ y: 104, rotate: 0 }}
        animate={{ y: [104, 92, 104], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '70px 110px' }}
      />
    </motion.svg>
  )
}
