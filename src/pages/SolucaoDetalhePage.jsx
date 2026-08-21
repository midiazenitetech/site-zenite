import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowRight, Check, X, ChevronRight, ChevronDown, ShieldCheck, ScanFace, Cctv, Bell, Fingerprint, QrCode, Quote, MessageCircle, MapPin, Send,
  MonitorPlay, GraduationCap, Smartphone, KeyRound, Users, Bot, PhoneCall, Sparkles, Headset, Cloud, Voicemail, Play, Snowflake, Thermometer,
  Clock, CalendarClock, FileText, PlugZap, BatteryCharging, CreditCard, Leaf, Zap, Building2, Lightbulb,
  Timer, Hourglass, BellRing, FileCheck2,
} from 'lucide-react'
import { solutions } from '../data/content'
import { solutionDetails } from '../data/solutionDetails'
import { paths, whatsappComTexto } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import { MouseParallax, Floaty } from '../components/ui/Parallax'
import { Dots, PlusMark, RadarPulse, LogoStack } from '../components/ui/Decor'
import HeroIllustration from '../components/illustrations/HeroIllustration'
import PainelIllustration from '../components/illustrations/PainelIllustration'
import ConciergIllustration from '../components/illustrations/ConciergIllustration'
import PabxIllustration from '../components/illustrations/PabxIllustration'
import EscolasIllustration from '../components/illustrations/EscolasIllustration'
import WhatsIllustration from '../components/illustrations/WhatsIllustration'
import CamarasFriasIllustration from '../components/illustrations/CamarasFriasIllustration'
import FrioSafeIllustration from '../components/illustrations/FrioSafeIllustration'
import AvantRhIllustration from '../components/illustrations/AvantRhIllustration'
import AvantChargeIllustration from '../components/illustrations/AvantChargeIllustration'
import PredioInteligenteIllustration from '../components/illustrations/PredioInteligenteIllustration'
import { MediaPlaceholder } from '../components/ui/Placeholders'

const byId = Object.fromEntries(solutions.map((s) => [s.id, s]))

const lineGrow = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

/* ---------- Primitivos ---------- */
function Eyebrow({ children, tone = 'light' }) {
  return (
    <span className={`block text-sm font-semibold uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-accent-400' : 'text-brand-600'}`}>
      {children}
    </span>
  )
}

function Title({ lead, accent, tail, tone = 'light' }) {
  const accentClass = tone === 'dark' ? 'text-accent-400' : 'text-gradient'
  return (
    <h2 className={`text-3xl font-bold leading-tight sm:text-4xl ${tone === 'dark' ? 'text-white' : 'text-[var(--color-ink)]'}`}>
      {lead}
      {accent && <span className={accentClass}>{accent}</span>}
      {tail}
    </h2>
  )
}

function SectionHead({ eyebrow, lead, accent, tail, subtitle, tone = 'light' }) {
  const subColor = tone === 'dark' ? 'text-slate-300' : 'text-[var(--color-ink-muted)]'
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <motion.div variants={fadeUp}>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </motion.div>
      )}
      <motion.div variants={fadeUp} className="mt-3">
        <Title lead={lead} accent={accent} tail={tail} tone={tone} />
      </motion.div>
      {subtitle && (
        <motion.p variants={fadeUp} className={`mt-4 text-lg leading-relaxed ${subColor}`}>
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

function PrimaryCta({ cta }) {
  if (!cta) return null
  return (
    <Link
      to={cta.to}
      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600"
    >
      {cta.label}
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

function Section({ children, tone = 'white', className = '' }) {
  const bg =
    tone === 'soft'
      ? 'border-y border-hairline bg-surface-soft'
      : tone === 'tint'
        ? 'border-y border-hairline bg-brand-50'
        : tone === 'dark'
          ? 'bg-brand-800'
          : 'bg-white'
  return (
    <section className={`relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:py-24 ${bg} ${className}`}>
      <motion.div {...reveal} variants={stagger(0.08)} className="relative z-10 mx-auto max-w-6xl">
        {children}
      </motion.div>
    </section>
  )
}

/* ---------- Grafismos do hero (tiles de vidro + trilhas + cards) ---------- */
function GlassTile({ icon: Icon, size = 60, iconClass = 'text-brand-600', badge = false }) {
  return (
    <div
      className="relative flex items-center justify-center rounded-2xl border border-white/70 bg-white/60 shadow-[0_14px_38px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md"
      style={{ width: size, height: size }}
    >
      <Icon style={{ width: size * 0.42, height: size * 0.42 }} className={iconClass} />
      {badge && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-accent-400 ring-2 ring-white" />}
    </div>
  )
}

function ScanCard() {
  return (
    <div className="w-40 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-xl bg-brand-50">
        <svg viewBox="0 0 80 80" className="h-full w-full">
          <circle cx="40" cy="31" r="12" fill="#213057" />
          <path d="M18 72 q0 -22 22 -22 q22 0 22 22 z" fill="#213057" />
        </svg>
        <span className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-accent-400" />
        <span className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-accent-400" />
        <span className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-accent-400" />
        <span className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-accent-400" />
        <motion.span
          className="absolute inset-x-2 h-[3px] rounded-full bg-accent-400"
          style={{ boxShadow: '0 0 10px 1px rgba(80,192,219,0.7)' }}
          initial={{ top: '12%' }}
          animate={{ top: ['12%', '82%', '12%'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Reconhecendo…</p>
    </div>
  )
}

// Feeds fictícios: o card de confirmação alterna os nomes para passar a
// sensação de plataforma viva, operando em tempo real.
const ACCESS_FEED = [
  { name: 'João Silva', time: '0,4s' },
  { name: 'Ana Beltrão', time: '0,3s' },
  { name: 'Carlos Mendes', time: '0,5s' },
  { name: 'Marina Rocha', time: '0,4s' },
]

// Nomes do painel de chamada (mesmos da foto oficial da solução).
const PICKUP_FEED = [
  { name: 'Enzo Batista', time: '16:58' },
  { name: 'Sofia Almeida', time: '16:55' },
  { name: 'Caio Mendes', time: '16:53' },
  { name: 'Laura Moreira', time: '16:50' },
]

// Rotinas resolvidas pela ZIPY IA (ConciergIA).
const ZIPY_FEED = [
  { name: 'Consulta agendada', time: '0,9s' },
  { name: 'Dúvida respondida', time: '0,6s' },
  { name: 'Lead qualificado', time: '1,2s' },
  { name: 'Horário remarcado', time: '0,8s' },
]

// Chamadas distribuídas pelo PABX em Nuvem.
const PABX_FEED = [
  { name: 'Ramal 204 · Vendas', time: '2s' },
  { name: 'Ramal 101 · Recepção', time: '1s' },
  { name: 'Filial Recife · URA', time: '3s' },
  { name: 'Ramal 305 · Suporte', time: '2s' },
]

// Alunos chegando à escola (GuardIA Escolas).
const SCHOOL_FEED = [
  { name: 'Maria Souza', time: '7:12' },
  { name: 'Pedro Lima', time: '7:14' },
  { name: 'Alice Ramos', time: '7:15' },
  { name: 'Davi Costa', time: '7:17' },
]

// Rotinas de venda resolvidas pela ZIPY no WhatsApp.
const WHATS_FEED = [
  { name: 'Pedido confirmado', time: '0,8s' },
  { name: 'Consulta agendada', time: '1,1s' },
  { name: 'Carrinho recuperado', time: '1,2s' },
  { name: 'Boleto enviado', time: '0,6s' },
]

// Leituras dos sensores das câmaras frias.
const FRIO_FEED = [
  { name: 'Câmara 01 · −18,4 °C', time: 'ok' },
  { name: 'Freezer 03 · −21,0 °C', time: 'ok' },
  { name: 'Balcão 02 · 3,8 °C', time: 'ok' },
  { name: 'Câmara 04 · −19,2 °C', time: 'ok' },
]

// Permanência acompanhada pelo FrioSafe (linha curta: o card trunca ~16 chars).
const FRIOSAFE_FEED = [
  { name: 'Ana B.', time: '78 min' },
  { name: 'João S.', time: 'pausa' },
  { name: 'Marina R.', time: '41 min' },
  { name: 'Carlos M.', time: 'saiu' },
]

// Registros de jornada do Avant RH (linha curta: o card trunca ~16 chars).
const RH_FEED = [
  { name: 'Ana B.', time: '07:58' },
  { name: 'João S.', time: '12:01' },
  { name: 'Marina R.', time: '13:02' },
  { name: 'Carlos M.', time: '18:00' },
]

// Sessões de recarga do Avant Charge (nomes curtos: o card trunca ~22 chars).
const CHARGE_FEED = [
  { name: 'Vaga 02', time: '34 kWh' },
  { name: 'Vaga 01', time: '18 kWh' },
  { name: 'Frota 07', time: '52 kWh' },
  { name: 'Vaga 03', time: '26 kWh' },
]

// Comandos executados pelo Prédio Inteligente.
const PREDIO_FEED = [
  { name: 'Luzes hall', time: 'on' },
  { name: 'EV vaga 12', time: '80%' },
  { name: 'Som piscina', time: 'on' },
  { name: 'Elevador P2', time: 'ok' },
]

function GrantedCard({ title = 'Acesso liberado', feed = ACCESS_FEED }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % feed.length), 3200)
    return () => clearInterval(t)
  }, [feed.length])
  const person = feed[idx]
  return (
    <div className="flex w-56 items-center gap-3 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <motion.span
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-700"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Check className="h-5 w-5 text-accent-400" />
      </motion.span>
      <div className="min-w-0 flex-1 text-left leading-tight">
        <p className="text-[11px] font-medium text-[var(--color-ink-muted)]">{title}</p>
        <AnimatePresence mode="wait">
          <motion.p
            key={person.name}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.28 }}
            className="truncate text-sm font-bold text-[var(--color-ink)]"
          >
            {person.name} · {person.time}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}

// Card "chamando no painel": mini TV com a fila de chamada e o nome em destaque.
function CallCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="overflow-hidden rounded-xl bg-brand-900 p-2">
        <motion.div
          className="rounded-lg bg-accent-400/20 px-2 py-1.5 ring-1 ring-accent-400/70"
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <p className="text-[10px] font-bold leading-tight text-white">Enzo Batista</p>
          <p className="text-[8px] font-medium text-accent-400">5º ano · Portaria norte</p>
        </motion.div>
        <div className="mt-1.5 h-2 rounded bg-white/10" />
        <div className="mt-1 h-2 w-3/4 rounded bg-white/10" />
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Chamando no painel…</p>
    </div>
  )
}

// Card "ZIPY IA respondendo": mini chat com a pergunta do cliente e a
// resposta da IA pulsando — contexto da ConciergIA.
function ChatCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="space-y-1.5 rounded-xl bg-brand-50 p-2">
        <div className="w-fit max-w-full rounded-lg rounded-bl-sm bg-white px-2 py-1 shadow-sm">
          <p className="text-[9px] font-medium leading-snug text-[var(--color-ink-soft)]">Queria marcar uma consulta…</p>
        </div>
        <motion.div
          className="ml-auto w-fit max-w-full rounded-lg rounded-br-sm bg-brand-700 px-2 py-1"
          animate={{ opacity: [1, 0.65, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <p className="text-[9px] font-medium leading-snug text-white">Tenho 3 horários amanhã. Qual prefere?</p>
        </motion.div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">ZIPY IA respondendo…</p>
    </div>
  )
}

// Card "WhatsApp oficial da empresa": cliente pergunta e a ZIPY IA responde
// na hora, com confirmação de leitura — contexto do WhatsApp com IA.
function WhatsCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="space-y-1.5 rounded-xl bg-brand-50 p-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-700">
            <MessageCircle className="h-3 w-3 text-accent-400" />
          </span>
          <p className="text-[9px] font-bold text-brand-700">WhatsApp · nº oficial</p>
        </div>
        <div className="w-fit max-w-full rounded-lg rounded-bl-sm bg-white px-2 py-1 shadow-sm">
          <p className="text-[9px] font-medium leading-snug text-[var(--color-ink-soft)]">Tem entrega pra hoje?</p>
        </div>
        <motion.div
          className="ml-auto w-fit max-w-full rounded-lg rounded-br-sm bg-brand-700 px-2 py-1"
          animate={{ opacity: [1, 0.65, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <p className="text-[9px] font-medium leading-snug text-white">Tem sim! Fecho seu pedido? ✓✓</p>
        </motion.div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">ZIPY vendendo 24/7…</p>
    </div>
  )
}

// Card "pais avisados na hora": notificação de chegada chegando no WhatsApp
// do responsável — contexto do GuardIA Escolas.
function NotifyCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="space-y-1.5 rounded-xl bg-brand-50 p-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-700">
            <Bell className="h-3 w-3 text-accent-400" />
          </span>
          <p className="text-[9px] font-bold text-brand-700">GuardIA · agora</p>
        </div>
        <motion.div
          className="rounded-lg rounded-tl-sm bg-white px-2 py-1.5 shadow-sm"
          animate={{ opacity: [1, 0.65, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <p className="text-[9px] font-medium leading-snug text-[var(--color-ink-soft)]">
            Sua filha <span className="font-bold text-[var(--color-ink)]">chegou às 7:12</span> ✓
          </p>
        </motion.div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Pais avisados na hora…</p>
    </div>
  )
}

// Card "temperatura sob controle": display frio com a leitura ao vivo e o
// termômetro pulsando — contexto das Câmaras Frias.
function TempCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-center gap-2.5 rounded-xl bg-brand-900 px-3">
        <motion.span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Snowflake className="h-4 w-4 text-accent-400" />
        </motion.span>
        <div className="leading-tight">
          <motion.p
            className="font-display text-lg font-bold text-white"
            animate={{ opacity: [1, 0.55, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            −18,4 °C
          </motion.p>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-accent-400">Faixa segura</p>
        </div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Monitorando 24/7…</p>
    </div>
  )
}

// Card "permanência em curso": cronômetro correndo dentro da câmara, com o
// estado de exposição — contexto do FrioSafe (controle ocupacional de frio).
function PermanenciaCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-center gap-2.5 rounded-xl bg-brand-900 px-3">
        <motion.span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Timer className="h-4 w-4 text-accent-400" />
        </motion.span>
        <div className="leading-tight">
          <motion.p
            className="font-display text-lg font-bold text-white"
            animate={{ opacity: [1, 0.55, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            72 min
          </motion.p>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-accent-400">Em exposição</p>
        </div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Permanência em curso…</p>
    </div>
  )
}

// Card "ponto registrado": display com o horário da marcação piscando —
// contexto do Avant RH (gestão de jornada).
function PontoCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-center gap-2.5 rounded-xl bg-brand-900 px-3">
        <motion.span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Fingerprint className="h-4 w-4 text-accent-400" />
        </motion.span>
        <div className="leading-tight">
          <motion.p
            className="font-display text-lg font-bold text-white"
            animate={{ opacity: [1, 0.55, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            07:58
          </motion.p>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-accent-400">Entrada · ok</p>
        </div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Ponto registrado…</p>
    </div>
  )
}

// Card "carregando": barra de bateria enchendo — contexto do Avant Charge.
function ChargeCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-center gap-2.5 rounded-xl bg-brand-900 px-3">
        <motion.span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PlugZap className="h-4 w-4 text-accent-400" />
        </motion.span>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="h-2.5 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full bg-accent-400"
              animate={{ width: ['18%', '86%', '18%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-accent-400">78% · 34 kWh</p>
        </div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Carregando…</p>
    </div>
  )
}

// Card "cenário ativado": mini fachada com janelas acendendo em sequência —
// contexto do Prédio Inteligente (automação predial).
function CenarioCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-center gap-2.5 rounded-xl bg-brand-900 px-3">
        <motion.span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Building2 className="h-4 w-4 text-accent-400" />
        </motion.span>
        <div className="grid grid-cols-4 gap-1">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
            i % 3 === 0 ? (
              <motion.span
                key={i}
                className="h-3.5 w-3.5 rounded-[3px] bg-accent-400"
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              />
            ) : (
              <span key={i} className="h-3.5 w-3.5 rounded-[3px] bg-white/15" />
            ),
          )}
        </div>
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">Cenário noite ativado…</p>
    </div>
  )
}

// Card "URA atendendo": equalizer de voz animado — contexto do PABX em Nuvem.
function UraCard() {
  return (
    <div className="w-44 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-[0_16px_40px_-14px_rgba(33,48,87,0.35)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-3">
        <span className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700">
          <PhoneCall className="h-4 w-4 text-accent-400" />
        </span>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 rounded-full bg-accent-400"
            initial={{ height: 8 }}
            animate={{ height: [8, 26 - Math.abs(i - 2.5) * 5, 8] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-brand-700">URA atendendo…</p>
    </div>
  )
}

// Grafismos flutuantes do hero — parametrizados por solução: cada tema define
// os 6 ícones dos tiles e os dois cards animados de contexto.
function HeroGrafismos({ theme }) {
  const [T1, T2, T3, T4, T5, T6] = theme.tiles
  return (
    <div className="absolute inset-0 z-0 hidden lg:block" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 760" fill="none">
        <motion.path
          d="M175 250 C 300 150 360 380 245 470" stroke="#a7c8e1" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" opacity="0.7"
          animate={{ strokeDashoffset: [0, -60] }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M1265 235 C 1150 150 1110 380 1225 465" stroke="#a7c8e1" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" opacity="0.7"
          animate={{ strokeDashoffset: [0, 60] }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      <Floaty depth={42} amplitude={14} duration={7} className="left-[6%] top-[27%]"><GlassTile icon={T1} size={64} /></Floaty>
      <Floaty depth={24} amplitude={12} duration={9} className="left-[13%] top-[14%]"><GlassTile icon={T2} size={46} iconClass="text-accent-500" /></Floaty>
      <Floaty depth={54} amplitude={16} duration={6.5} className="left-[3%] top-[54%]"><GlassTile icon={T3} size={54} /></Floaty>
      <Floaty depth={30} amplitude={12} duration={8} delay={0.4} className="bottom-[10%] left-[4%] hidden xl:block">{theme.leftCard}</Floaty>
      <Floaty depth={18} amplitude={10} duration={10} className="left-[20%] top-[64%]"><Dots /></Floaty>
      <Floaty depth={26} amplitude={8} duration={9} className="left-[17%] top-[41%]"><PlusMark /></Floaty>

      <Floaty depth={42} amplitude={14} duration={7.5} className="right-[6%] top-[25%]"><GlassTile icon={T4} size={62} /></Floaty>
      <Floaty depth={24} amplitude={12} duration={9} className="right-[14%] top-[13%]"><GlassTile icon={T5} size={46} /></Floaty>
      <Floaty depth={52} amplitude={16} duration={6.5} className="right-[4%] top-[52%]"><GlassTile icon={T6} size={54} badge /></Floaty>
      <Floaty depth={30} amplitude={12} duration={8} delay={0.5} className="bottom-[10%] right-[4%] hidden xl:block">{theme.rightCard}</Floaty>
      <Floaty depth={18} amplitude={10} duration={10} className="right-[21%] top-[62%]"><Dots /></Floaty>
      <Floaty depth={26} amplitude={8} duration={9} className="right-[17%] top-[41%]"><PlusMark /></Floaty>
    </div>
  )
}

// ============================================================
// Temas de contexto por solução: vetores, ícones e cards animados que
// ambientam o MESMO modelo de página para cada solução específica.
// ============================================================
const solutionThemes = {
  guardia: {
    tiles: [ScanFace, ShieldCheck, Fingerprint, QrCode, Cctv, Bell],
    leftCard: <ScanCard />,
    rightCard: <GrantedCard />,
    Illustration: HeroIllustration,
  },
  'painel-de-chamada': {
    tiles: [MonitorPlay, GraduationCap, Smartphone, KeyRound, Users, Bell],
    leftCard: <CallCard />,
    rightCard: <GrantedCard title="Saída confirmada" feed={PICKUP_FEED} />,
    Illustration: PainelIllustration,
  },
  conciergia: {
    tiles: [MessageCircle, Sparkles, PhoneCall, Bot, Headset, Bell],
    leftCard: <ChatCard />,
    rightCard: <GrantedCard title="Resolvido pela ZIPY IA" feed={ZIPY_FEED} />,
    Illustration: ConciergIllustration,
  },
  pabx: {
    tiles: [PhoneCall, Cloud, Voicemail, Smartphone, Headset, Bell],
    leftCard: <UraCard />,
    rightCard: <GrantedCard title="Chamada atendida" feed={PABX_FEED} />,
    Illustration: PabxIllustration,
  },
  escolas: {
    tiles: [ScanFace, GraduationCap, Bell, Smartphone, Cctv, ShieldCheck],
    leftCard: <NotifyCard />,
    rightCard: <GrantedCard title="Entrada confirmada" feed={SCHOOL_FEED} />,
    Illustration: EscolasIllustration,
  },
  'whatsapp-com-ia': {
    tiles: [MessageCircle, Bot, Sparkles, Smartphone, Users, ShieldCheck],
    leftCard: <WhatsCard />,
    rightCard: <GrantedCard title="Resolvido pela ZIPY IA" feed={WHATS_FEED} />,
    Illustration: WhatsIllustration,
  },
  'camaras-frias': {
    tiles: [Thermometer, Snowflake, Bell, Cloud, Smartphone, ShieldCheck],
    leftCard: <TempCard />,
    rightCard: <GrantedCard title="Leitura registrada" feed={FRIO_FEED} />,
    Illustration: CamarasFriasIllustration,
  },
  friosafe: {
    tiles: [Timer, Snowflake, ScanFace, BellRing, Hourglass, FileCheck2],
    leftCard: <PermanenciaCard />,
    rightCard: <GrantedCard title="Permanência registrada" feed={FRIOSAFE_FEED} />,
    Illustration: FrioSafeIllustration,
  },
  'avant-rh': {
    tiles: [Fingerprint, Clock, ScanFace, CalendarClock, FileText, Smartphone],
    leftCard: <PontoCard />,
    rightCard: <GrantedCard title="Ponto registrado" feed={RH_FEED} />,
    Illustration: AvantRhIllustration,
  },
  'avant-charge': {
    tiles: [PlugZap, BatteryCharging, Smartphone, CreditCard, Leaf, Zap],
    leftCard: <ChargeCard />,
    rightCard: <GrantedCard title="Recarga concluída" feed={CHARGE_FEED} />,
    Illustration: AvantChargeIllustration,
  },
  'predio-inteligente': {
    tiles: [Building2, ScanFace, Lightbulb, Cctv, PlugZap, Smartphone],
    leftCard: <CenarioCard />,
    rightCard: <GrantedCard title="Comando executado" feed={PREDIO_FEED} />,
    Illustration: PredioInteligenteIllustration,
  },
}

/* ---------- 1 · Hero + métricas ---------- */
// Bordas internas do painel de métricas: 2×2 no mobile, 1×4 a partir de sm.
const METRIC_BORDERS = [
  'border-b border-r border-hairline sm:border-b-0',
  'border-b border-hairline sm:border-b-0 sm:border-r',
  'border-r border-hairline',
  '',
]

function Hero({ hero, name, theme }) {
  const BadgeIcon = hero.badgeIcon || ShieldCheck
  const Illustration = theme.Illustration
  return (
    <section className="bg-aurora relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24">
      <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <span
        className="pointer-events-none absolute -top-44 left-1/2 h-96 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-accent-400/10 blur-3xl"
        aria-hidden="true"
      />
      <RadarPulse />
      <HeroGrafismos theme={theme} />
      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6"
      >
        <motion.nav
          variants={fadeUp}
          aria-label="Trilha de navegação"
          className="flex items-center justify-center gap-1.5 text-sm text-[var(--color-ink-muted)]"
        >
          <Link to={paths.home} className="hover:text-brand-700">Início</Link>
          <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
          <Link to={paths.solucoes} className="hover:text-brand-700">Soluções</Link>
          <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
          <span className="font-medium text-brand-700">{name}</span>
        </motion.nav>

        <motion.span
          variants={fadeUp}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-[var(--shadow-soft)]"
        >
          <BadgeIcon className="h-4 w-4 text-brand-600" />
          {hero.badge}
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="mt-6 text-4xl font-bold leading-[1.08] text-[var(--color-ink)] sm:text-5xl lg:text-[3.5rem]"
        >
          {hero.titleLead}
          <span className="text-gradient">{hero.titleAccent}</span>
        </motion.h1>

        {/* Mobile: ilustração vetorial animada da solução (entre título e descrição) */}
        <motion.div variants={scaleIn} className="mx-auto mt-6 w-full max-w-md lg:hidden">
          <Illustration />
        </motion.div>

        <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-muted)]">
          {hero.subtitle}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={hero.primaryCta.to}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600 sm:w-auto"
          >
            {hero.primaryCta.label}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={hero.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5 text-accent-500" />
            {hero.secondaryCta.label}
          </a>
        </motion.div>

        {/* Métricas da solução — painel de vidro com ícones */}
        <motion.div variants={fadeUp} className="mx-auto mt-12 max-w-2xl">
          <div className="glass grid grid-cols-2 overflow-hidden rounded-2xl sm:grid-cols-4">
            {hero.metrics.map((m, i) => {
              const Icon = m.icon
              return (
                <div key={m.label} className={`flex flex-col items-center gap-1.5 px-3 py-5 text-center ${METRIC_BORDERS[i]}`}>
                  {Icon && (
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                  )}
                  <p className="font-display text-2xl font-bold text-brand-600 sm:text-[1.75rem]">
                    {m.count != null ? <AnimatedCounter value={m.count} prefix={m.prefix || ''} suffix={m.suffix || ''} /> : m.value}
                  </p>
                  <p className="text-xs font-medium leading-snug text-[var(--color-ink-muted)]">{m.label}</p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ---------- 2 · Resultados comprovados (bento) ---------- */
// Depoimento em vídeo dentro do grid de provas: thumbnail com play flutuante
// pulsando; ao clicar, o vídeo do YouTube toca ali mesmo, no lugar da capa.
// Quando o contêiner não é 16:9 (desktop usa 4:3), a capa é encaixada inteira
// (contain) sobre um degradê azul, com as bordas superior/inferior dissolvidas
// por máscara — nada do conteúdo da thumbnail é cortado.
const VIDEO_BG = 'linear-gradient(180deg, #014171 0%, #213057 55%, #18233f 100%)'
const VIDEO_EDGE_MASK = 'linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)'

function ProofVideo({ video, vertical = false }) {
  const [playing, setPlaying] = useState(false)
  // Poster sempre encaixado INTEIRO (contain) sobre o degradê azul, com as
  // bordas dissolvidas por máscara para esconder a sobra ao redor. Exceção:
  // slot horizontal no mobile é 16:9 = a capa preenche exata (cover, sem máscara).
  const posterFit = vertical
    ? 'object-contain [-webkit-mask-image:var(--video-edge-mask)] [mask-image:var(--video-edge-mask)]'
    : 'object-cover sm:object-contain sm:[-webkit-mask-image:var(--video-edge-mask)] sm:[mask-image:var(--video-edge-mask)]'
  if (playing) {
    return (
      <div className="h-full w-full overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]" style={{ background: VIDEO_BG }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={video.label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    )
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Assistir vídeo: ${video.label}`}
      style={{ background: VIDEO_BG }}
      className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    >
      <img
        src={video.poster}
        alt={video.label}
        loading="lazy"
        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${posterFit}`}
        style={{ '--video-edge-mask': VIDEO_EDGE_MASK }}
      />
      <span className="absolute inset-0 bg-brand-900/30 transition-colors group-hover:bg-brand-900/40" aria-hidden="true" />
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.span
          className="absolute h-16 w-16 rounded-full bg-white/50"
          animate={{ scale: [1, 1.55], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
        <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lg transition-transform group-hover:scale-110">
          <Play className="ml-1 h-7 w-7 fill-current" />
        </span>
      </span>
    </button>
  )
}

function ProofGrid({ data }) {
  // Vídeo linkado ocupa o slot correspondente à sua orientação:
  // horizontal (padrão) → col. 1 · vertical → col. 3. Sem vídeo = duas imagens.
  const horizontalVideo = data.video && data.video.orientation !== 'vertical' ? data.video : null
  const verticalVideo = data.video && data.video.orientation === 'vertical' ? data.video : null
  return (
    <Section tone="soft">
      {/* GEOMETRIA PADRONIZADA (igual em todas as soluções): o aspect do
          contêiner fixa a altura do grid — imagem ~4:3 (col. 1), ~2:3 (col. 3),
          colunas 2fr/1.45fr/1fr. O conteúdo da coluna do meio NÃO estica as
          linhas (minmax(0,1fr)); textos devem caber nos cards. */}
      <div className="grid gap-4 sm:aspect-[2.8/1] sm:grid-cols-[2fr_1.45fr_1fr] sm:grid-rows-2 lg:aspect-[3.05/1]">
        {/* Coluna 1 — mídia horizontal (16:9 no mobile · ~4:3 no desktop) */}
        <motion.div variants={fadeUp} className="aspect-video sm:col-start-1 sm:row-span-2 sm:aspect-auto sm:h-full sm:min-h-0">
          {horizontalVideo ? (
            <ProofVideo video={horizontalVideo} />
          ) : data.horizontalImage ? (
            <img
              src={data.horizontalImage}
              alt={data.horizontalImageLabel}
              loading="lazy"
              style={data.horizontalImagePos ? { objectPosition: data.horizontalImagePos } : undefined}
              className="h-full w-full rounded-2xl object-cover shadow-[var(--shadow-soft)]"
            />
          ) : (
            <MediaPlaceholder label={data.horizontalImageLabel} className="h-full" />
          )}
        </motion.div>

        {/* Coluna 2 — linha 1: métrica de autoridade (orientada à esquerda).
            As marcas são sobrepostas e o fade é aplicado no grupo inteiro,
            da esquerda (opaca) para a direita (transparente). */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col justify-center gap-2 rounded-2xl bg-brand-700 p-4 text-left text-white sm:col-start-2 sm:row-start-1 sm:min-h-0 lg:gap-3 lg:p-5"
        >
          <LogoStack logos={data.metric.logos} sizeClass="h-9 w-9 lg:h-12 lg:w-12" />
          <p className="text-base font-bold leading-snug lg:text-xl">
            <span className="text-accent-400">
              <AnimatedCounter value={data.metric.count} prefix={data.metric.prefix || ''} />
            </span>{' '}
            {data.metric.label} {data.metric.sub}
          </p>
        </motion.div>

        {/* Coluna 2 — linha 2: depoimento (citação como elemento principal) */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col justify-center rounded-2xl border border-hairline bg-white p-4 sm:col-start-2 sm:row-start-2 sm:min-h-0 lg:p-5"
        >
          <Quote className="h-4 w-4 text-brand-300 lg:h-5 lg:w-5" />
          <p className="mt-1.5 text-sm font-bold leading-snug text-[var(--color-ink)] lg:text-lg">
            “{data.testimonial.quote}”
          </p>
          <p className="mt-2 text-sm font-bold text-[var(--color-ink)] lg:mt-3">{data.testimonial.author}</p>
          <p className="mt-0.5 text-xs text-brand-600">
            {data.testimonial.role} · {data.testimonial.org}
          </p>
        </motion.div>

        {/* Coluna 3 — mídia vertical (~2:3 no desktop; no mobile: quadrada,
            ou 9:16 quando há vídeo vertical) */}
        <motion.div
          variants={fadeUp}
          className={`${verticalVideo ? 'aspect-[9/16]' : 'aspect-square'} sm:col-start-3 sm:row-span-2 sm:aspect-auto sm:h-full sm:min-h-0`}
        >
          {verticalVideo ? (
            <ProofVideo video={verticalVideo} vertical />
          ) : data.verticalImage ? (
            <img
              src={data.verticalImage}
              alt={data.verticalImageLabel}
              loading="lazy"
              style={data.verticalImagePos ? { objectPosition: data.verticalImagePos } : undefined}
              className="h-full w-full rounded-2xl object-cover shadow-[var(--shadow-soft)]"
            />
          ) : (
            <MediaPlaceholder label={data.verticalImageLabel} className="h-full" />
          )}
        </motion.div>
      </div>
    </Section>
  )
}

/* ---------- 3 · O problema ---------- */
function Problem({ data }) {
  return (
    <Section tone="dark">
      {/* No mobile a ordem é: título → lista → subtítulo + CTA. No desktop o
          grid reposiciona: título e subtítulo/CTA à esquerda, lista à direita. */}
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-x-16 lg:gap-y-8">
        <div className="text-center lg:self-end lg:text-left">
          <motion.div variants={fadeUp}>
            <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-3">
            <Title lead={data.title} accent={data.titleAccent} tone="dark" />
          </motion.div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {data.items.map((it) => (
            <motion.li
              key={it}
              variants={fadeUp}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400 ring-1 ring-inset ring-red-500/20">
                <X className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <p className="text-[15px] leading-relaxed text-slate-200">{it}</p>
            </motion.li>
          ))}
        </ul>
        <div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
          <motion.p variants={fadeUp} className="mx-auto max-w-md text-lg leading-relaxed text-slate-300 lg:mx-0">
            {data.intensifier}
          </motion.p>
          {data.cta && (
            <motion.div variants={fadeUp} className="mt-6">
              <Link
                to={data.cta.to}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600"
              >
                {data.cta.label}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </Section>
  )
}

/* ---------- 4 · A solução ---------- */
function Solution({ data }) {
  return (
    <Section tone="white">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div variants={scaleIn} className="relative mx-auto mb-6 w-full max-w-sm lg:mb-0 lg:max-w-md">
          {data.image ? (
            <img
              src={data.image}
              alt={data.imageLabel}
              loading="lazy"
              style={data.imagePos ? { objectPosition: data.imagePos } : undefined}
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
            />
          ) : (
            <MediaPlaceholder label={data.imageLabel} className="aspect-[4/5]" />
          )}
          {/* Cartão flutuante do sonho: ancorado à imagem e transbordando para
              fora dela, sem cobrir muito da área da foto */}
          <motion.div
            variants={fadeUp}
            className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-white/15 bg-brand-900/90 p-4 text-left shadow-[0_18px_45px_-18px_rgba(17,25,48,0.7)] backdrop-blur-md sm:p-5 lg:-left-10 lg:bottom-8 lg:right-auto lg:w-72"
          >
            <p className="text-base font-semibold leading-snug text-white sm:text-lg">
              {data.dream}
            </p>
          </motion.div>
        </motion.div>
        <div className="text-center lg:text-left">
          <motion.div variants={fadeUp}>
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-2">
            <Title lead={data.title} accent={data.titleAccent} />
          </motion.div>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-[var(--color-ink-muted)] lg:mx-0">
            {data.desc}
          </motion.p>
          <div className="mx-auto mt-6 grid max-w-md gap-6 sm:grid-cols-2 lg:mx-0">
            {data.points.map((p) => (
              <motion.div key={p.title} variants={fadeUp}>
                <p className="text-2xl font-bold text-gradient">{p.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{p.text}</p>
              </motion.div>
            ))}
          </div>
          <motion.div variants={fadeUp} className="mt-8">
            <Link
              to={data.cta.to}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600"
            >
              {data.cta.label}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}

/* ---------- 5 · Depoimento em destaque ---------- */
// Fade de baixo para cima (mobile/tablet): a base da foto se dissolve no
// azul-escuro da seção, integrando a imagem ao depoimento logo abaixo.
const BOTTOM_FADE = 'linear-gradient(to top, transparent 0%, #000 52%)'
// Fades laterais (desktop): a foto ao lado do depoimento termina em
// transparência dos dois lados — sem borda visível, sem esticar com a tela.
const SIDE_FADE = 'linear-gradient(to right, transparent 0%, #000 32%, #000 85%, transparent 100%)'

function FeaturedTestimonial({ data }) {
  return (
    <section className="relative overflow-hidden bg-brand-900">
      {/* Mobile/tablet: foto no topo, de um lado ao outro da tela */}
      <div className="h-60 w-full sm:h-72 md:h-80 lg:hidden" aria-hidden="true">
        <img
          src={data.photo}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[center_22%]"
          style={{ maskImage: BOTTOM_FADE, WebkitMaskImage: BOTTOM_FADE }}
        />
      </div>
      {/* Desktop: foto ao lado do depoimento, mesclada por fades laterais */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] max-w-[820px] lg:block" aria-hidden="true">
        <img
          src={data.photo}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[65%_center]"
          style={{ maskImage: SIDE_FADE, WebkitMaskImage: SIDE_FADE }}
        />
      </div>
      <motion.div
        {...reveal}
        variants={stagger(0.08)}
        className="relative z-10 mx-auto -mt-14 max-w-6xl px-4 pb-14 sm:-mt-16 sm:px-6 sm:pb-16 lg:mt-0 lg:flex lg:min-h-[26rem] lg:items-center lg:pb-20 lg:pt-20"
      >
        <motion.figure variants={fadeUp} className="relative mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-lg lg:text-left">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none font-display text-[8rem] font-bold leading-none text-white/10 sm:-top-12 sm:text-[9rem] lg:left-0 lg:translate-x-0"
          >
            “
          </span>
          <blockquote className="relative pt-10 text-2xl font-semibold leading-snug text-white sm:pt-12 sm:text-3xl">
            “{data.quote}”
          </blockquote>
          <span className="mx-auto mt-7 block h-1 w-12 rounded-full bg-accent-400 lg:mx-0" aria-hidden="true" />
          <figcaption className="mt-5">
            <p className="font-bold text-white">{data.author}</p>
            <p className="text-sm text-accent-400">{data.role} · {data.org}</p>
          </figcaption>
        </motion.figure>
      </motion.div>
    </section>
  )
}

/* ---------- 6 · Como funciona ---------- */
function HowItWorks({ data }) {
  // Etapa ativa: cicla sozinha e responde ao hover — dá vida ao fluxo sem exigir clique.
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % data.steps.length), 2800)
    return () => clearInterval(t)
  }, [data.steps.length])

  // Centro de cada coluna da grade lg (funciona para qualquer nº de etapas)
  const n = data.steps.length
  const centers = data.steps.map((_, i) => `${((2 * i + 1) * 100) / (2 * n)}%`)

  return (
    // border-t: divisória entre esta seção e a anterior (Solução), ambas brancas
    <Section tone="white" className="border-t border-hairline">
      <SectionHead eyebrow={data.eyebrow} lead={data.title} accent={data.titleAccent} subtitle={data.subtitle} />
      <div className="relative mt-12 lg:mt-16">
        <motion.div
          variants={lineGrow}
          aria-hidden="true"
          style={{ left: centers[0], right: `calc(100% - ${centers[n - 1]})` }}
          className="absolute top-8 hidden h-[2px] origin-left bg-brand-200 lg:block"
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-8 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-400 shadow-[0_0_10px_2px_rgba(80,192,219,0.7)] lg:block"
          initial={false}
          animate={{ left: centers[active % centers.length] }}
          transition={{ type: 'spring', stiffness: 70, damping: 16 }}
        />
        <div className={`grid gap-8 sm:grid-cols-2 sm:gap-10 lg:gap-6 ${n >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          {data.steps.map((s, i) => {
            const Icon = s.icon
            const isActive = i === active
            return (
              <motion.div
                key={s.title}
                variants={fadeUp}
                onMouseEnter={() => setActive(i)}
                className="relative flex items-start gap-4 text-left sm:flex-col sm:items-center sm:text-center"
              >
                {/* conector vertical da linha do tempo (apenas mobile) */}
                {i < data.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-8 top-[4.5rem] h-[calc(100%-2.5rem)] w-px -translate-x-1/2 border-l-2 border-dashed border-brand-200 sm:hidden"
                  />
                )}
                <span
                  className={`relative inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-[var(--shadow-card)] transition-all duration-300 ${
                    isActive ? 'scale-105 bg-brand-600 ring-4 ring-accent-400/35' : 'bg-brand-700'
                  }`}
                >
                  <Icon className="h-7 w-7" />
                  <span
                    className={`absolute -right-1.5 -top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold transition-colors duration-300 ${
                      isActive ? 'bg-accent-400 text-brand-900' : 'bg-brand-100 text-brand-700'
                    }`}
                  >
                    {i + 1}
                  </span>
                </span>
                <div>
                  <h3 className={`text-base font-bold transition-colors duration-300 sm:mt-5 ${isActive ? 'text-brand-600' : 'text-[var(--color-ink)]'}`}>
                    {s.title}
                  </h3>
                  <p className="mt-1.5 max-w-[17rem] text-sm leading-relaxed text-[var(--color-ink-muted)] sm:max-w-[15rem]">{s.text}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
      {data.cta && (
        <motion.div variants={fadeUp} className="mt-12 text-center">
          <PrimaryCta cta={data.cta} />
        </motion.div>
      )}
    </Section>
  )
}

/* ---------- 7 · O que o cliente ganha (antes → depois) ---------- */
function Gains({ data }) {
  return (
    <Section tone="soft">
      <SectionHead eyebrow={data.eyebrow} lead={data.title} accent={data.titleAccent} subtitle={data.subtitle} />
      <div className="relative mt-12 grid gap-6 sm:grid-cols-2">
        <motion.div variants={fadeUp} className="rounded-3xl border border-hairline bg-white p-7">
          <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">{data.beforeLabel}</p>
          <ul className="mt-5 space-y-3">
            {data.before.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <X className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </motion.div>
        {/* Selo de transformação — mobile: no fluxo, exatamente na divisa entre
            os dois cards (não é empurrado quando um card cresce) */}
        <span aria-hidden="true" className="z-10 -my-9 flex justify-center sm:hidden">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-[var(--color-surface-soft)] bg-accent-400 text-brand-900 shadow-[var(--shadow-card)]">
            <ArrowRight className="h-5 w-5 rotate-90" strokeWidth={2.5} />
          </span>
        </span>
        {/* Desktop: absoluto no centro, entre as colunas */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[var(--color-surface-soft)] bg-accent-400 text-brand-900 shadow-[var(--shadow-card)] sm:inline-flex"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
        </span>
        <motion.div variants={fadeUp} className="rounded-3xl bg-brand-700 p-7 text-white shadow-[var(--shadow-glow)]">
          <p className="text-sm font-bold uppercase tracking-wider text-accent-400">{data.afterLabel}</p>
          <ul className="mt-5 space-y-3">
            {data.after.map((a) => (
              <li key={a} className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-100">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-400/20 text-accent-400">
                  <Check className="h-4 w-4" />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      {data.cta && (
        <motion.div variants={fadeUp} className="mt-10 text-center">
          <PrimaryCta cta={data.cta} />
        </motion.div>
      )}
    </Section>
  )
}

/* ---------- 8 · Por que a Zênite Tech ---------- */
function WhyZenite({ data }) {
  return (
    <Section tone="white">
      <SectionHead eyebrow={data.eyebrow} lead={data.title} accent={data.titleAccent} subtitle={data.subtitle} />
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((it) => {
          const Icon = it.icon
          return (
            <motion.div
              key={it.title}
              variants={fadeUp}
              className="group rounded-3xl border border-hairline bg-white p-7 text-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-card)] sm:text-left"
            >
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white transition-colors duration-300 group-hover:bg-accent-400 group-hover:text-brand-900 sm:mx-0">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[var(--color-ink)]">{it.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{it.text}</p>
            </motion.div>
          )
        })}
      </div>
      {data.cta && (
        <motion.div variants={fadeUp} className="mt-10 text-center">
          <PrimaryCta cta={data.cta} />
        </motion.div>
      )}
    </Section>
  )
}

/* ---------- 9 · Funcionalidades + o que tem incluso ---------- */
function Package({ data }) {
  return (
    <Section tone="tint">
      {/* No mobile: texto → listagem → CTA. No desktop o grid reposiciona:
          texto e CTA à esquerda, listagem à direita. */}
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8">
        <div className="text-center lg:self-end lg:text-left">
          <motion.div variants={fadeUp}>
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-3">
            <Title lead={data.title} accent={data.titleAccent} />
          </motion.div>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-[var(--color-ink-muted)] lg:mx-0">
            {data.desc}
          </motion.p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {data.items.map((it) => {
            const Icon = it.icon
            return (
              <motion.div
                key={it.label}
                variants={fadeUp}
                className="group flex items-center gap-3 rounded-xl border border-hairline bg-white px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[14px] font-medium text-[var(--color-ink-soft)]">{it.label}</span>
              </motion.div>
            )
          })}
        </div>
        <motion.div variants={fadeUp} className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
          <Link
            to={data.cta.to}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600"
          >
            {data.cta.label}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </Section>
  )
}

/* ---------- 10 · Cases e depoimentos (selecionáveis) ---------- */
function Cases({ data }) {
  const [active, setActive] = useState(0)
  const c = data.items[active]
  return (
    <Section tone="white">
      <SectionHead eyebrow={data.eyebrow} lead={data.title} accent={data.titleAccent} />
      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {data.items.map((it, i) => (
            <button
              type="button"
              key={it.org}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`flex min-w-[13rem] cursor-pointer snap-start items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:min-w-0 ${
                i === active ? 'border-brand-600 bg-brand-50 shadow-[var(--shadow-soft)]' : 'border-hairline bg-white hover:border-brand-200 hover:bg-surface-soft'
              }`}
            >
              <img src={it.logo} alt={it.org} className="h-9 w-9 shrink-0 rounded-lg border border-hairline bg-white object-contain p-1" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-[var(--color-ink)]">{it.org}</span>
                <span className="flex items-center gap-1 text-xs text-[var(--color-ink-muted)]">
                  <MapPin className="h-3 w-3 shrink-0 text-brand-300" aria-hidden="true" />
                  {it.location}
                </span>
              </span>
              <ChevronRight
                aria-hidden="true"
                className={`hidden h-4 w-4 shrink-0 transition-all duration-200 lg:block ${i === active ? 'translate-x-0 text-brand-600 opacity-100' : '-translate-x-1 opacity-0'}`}
              />
            </button>
          ))}
        </div>
        <motion.blockquote
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col rounded-3xl border border-hairline bg-surface-soft p-8"
        >
          <Quote className="h-9 w-9 text-brand-300" />
          <p className="mt-4 flex-1 text-lg italic leading-relaxed text-[var(--color-ink-soft)] sm:text-xl">“{c.quote}”</p>
          <footer className="mt-6 flex items-center gap-4">
            <img src={c.logo} alt={c.org} className="h-12 w-12 rounded-full border border-hairline bg-white object-contain p-1.5" />
            <div>
              <p className="font-bold text-[var(--color-ink)]">{c.author}</p>
              <p className="text-sm text-brand-600">{c.role} · {c.org}</p>
            </div>
          </footer>
        </motion.blockquote>
      </div>
    </Section>
  )
}

/* ---------- 11 · Perguntas frequentes ---------- */
// Em dispositivos de toque, animar a altura do acordeão reflui a página inteira
// a cada frame e derruba o frame rate — expandimos instantaneamente nesses
// aparelhos e mantemos a animação suave onde há potência (desktop).
const COARSE_POINTER =
  typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches

function FaqItem({ item, open, onToggle, id }) {
  return (
    <motion.div variants={fadeUp} className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-[var(--shadow-soft)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600"
      >
        <span className={`text-[15px] font-bold transition-colors duration-200 sm:text-base ${open ? 'text-brand-600' : 'text-[var(--color-ink)]'}`}>
          {item.q}
        </span>
        <span
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open ? 'rotate-180 bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: COARSE_POINTER ? 0 : 0.25, ease: 'easeOut' }}
          >
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// Caixa "tire suas dúvidas": placeholder com efeito de digitação; o envio abre
// o WhatsApp da Zênite com o texto digitado já pré-preenchido, prefixado pelo
// nome da página de origem (ex.: "*Solução GuardIA* - ...").
function WhatsAppAsk({ ask, name }) {
  const [value, setValue] = useState('')
  const [typed, setTyped] = useState('')

  useEffect(() => {
    let i = 0
    let deleting = false
    let timer
    const tick = () => {
      i += deleting ? -1 : 1
      setTyped(ask.placeholder.slice(0, i))
      if (!deleting && i === ask.placeholder.length) {
        deleting = true
        timer = setTimeout(tick, 2400)
      } else if (deleting && i === 0) {
        deleting = false
        timer = setTimeout(tick, 700)
      } else {
        timer = setTimeout(tick, deleting ? 40 : 90)
      }
    }
    timer = setTimeout(tick, 500)
    return () => clearTimeout(timer)
  }, [ask.placeholder])

  const submit = (e) => {
    e.preventDefault()
    const texto = value.trim() || ask.fallbackMessage
    window.open(whatsappComTexto(`*Solução ${name}* - ${texto}`), '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.form variants={fadeUp} onSubmit={submit} className="mx-auto mt-8 flex max-w-3xl items-stretch gap-3">
      <label htmlFor="faq-duvida" className="sr-only">{ask.placeholder}</label>
      <input
        id="faq-duvida"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={`${typed}${typed.length < ask.placeholder.length ? '|' : ''}`}
        className="w-full flex-1 rounded-xl border border-hairline bg-white px-5 py-3.5 text-[15px] text-[var(--color-ink)] shadow-[var(--shadow-soft)] outline-none transition-all duration-200 placeholder:text-[var(--color-ink-muted)] focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
      />
      <button
        type="submit"
        aria-label="Enviar dúvida no WhatsApp"
        className="inline-flex w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-grape-500 text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600"
      >
        <Send className="h-5 w-5" />
      </button>
    </motion.form>
  )
}

function Faq({ data, name }) {
  const [open, setOpen] = useState(0)
  return (
    <Section tone="soft">
      <SectionHead lead={data.title} accent={data.titleAccent} />
      <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
        {data.items.map((item, i) => (
          <FaqItem
            key={item.q}
            item={item}
            id={`faq-item-${i}`}
            open={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          />
        ))}
      </div>
      <WhatsAppAsk ask={data.ask} name={name} />
    </Section>
  )
}

/* ---------- 12 · CTA final ---------- */
function FinalCta({ cta, name }) {
  return (
    <section className="relative overflow-hidden bg-brand-900 px-4 py-20 sm:px-6 sm:py-24">
      <span className="pointer-events-none absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent-500/15 blur-3xl" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-grape-500/20 blur-3xl" aria-hidden="true" />
      <RadarPulse
        className="left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2"
        ringClass="border-accent-400/35"
      />
      <div className="pointer-events-none absolute left-4 bottom-6 hidden lg:block" aria-hidden="true"><Dots tone="dark" /></div>
      <div className="pointer-events-none absolute right-4 top-6 hidden lg:block" aria-hidden="true"><Dots tone="dark" /></div>
      <motion.div {...reveal} variants={stagger(0.1)} className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-400 backdrop-blur"
        >
          <ShieldCheck className="h-4 w-4" />
          {name}
        </motion.span>
        <motion.h2 variants={fadeUp} className="mt-5 text-3xl font-bold text-white sm:text-4xl">
          {cta.title}
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
          {cta.text}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={cta.primaryCta.to}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {cta.primaryCta.label}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={cta.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <MessageCircle className="h-5 w-5 text-accent-400" />
            {cta.secondaryCta.label}
          </a>
        </motion.div>
        {cta.tagline && (
          <motion.p variants={fadeUp} className="mt-9 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">
            {cta.tagline}
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}

// key={slug}: navegar entre soluções não troca a rota (mesma /solucoes/:slug),
// então sem remontar a página os reveals `once` já consumidos deixariam o novo
// conteúdo preso em "hidden" (seções sumidas até recarregar).
export default function SolucaoDetalhePage() {
  const { slug } = useParams()
  return <SolucaoDetalhe key={slug} slug={slug} />
}

function SolucaoDetalhe({ slug }) {
  const detail = solutionDetails[slug]
  const base = byId[slug]
  const theme = solutionThemes[slug] || solutionThemes.guardia

  if (!detail || !base) return <Navigate to={paths.solucoes} replace />

  return (
    <MouseParallax>
      <Hero hero={detail.hero} name={base.name} theme={theme} />
      <ProofGrid data={detail.proofGrid} />
      <Problem data={detail.problem} />
      <Solution data={detail.solution} />
      <HowItWorks data={detail.howItWorks} />
      <FeaturedTestimonial data={detail.featured} />
      {/* Blocos OPCIONAIS: só renderizam quando a solução declara a chave.
          Reaproveitam os MESMOS componentes de seção, para copy extensa que não
          cabe nos 12 blocos padrão (caso do FrioSafe). A posição de cada um foi
          escolhida para manter a alternância de tons (dark → soft → white →
          dark → white → soft…). Sem as chaves, a ordem das demais soluções
          permanece exatamente como era. */}
      {detail.gainsExtra && <Gains data={detail.gainsExtra} />}
      {detail.whyExtra && <WhyZenite data={detail.whyExtra} />}
      {detail.problemExtra && <Problem data={detail.problemExtra} />}
      {detail.solutionExtra && <Solution data={detail.solutionExtra} />}
      <Gains data={detail.gains} />
      <WhyZenite data={detail.why} />
      <Package data={detail.packageInfo} />
      {detail.featuredExtra && <FeaturedTestimonial data={detail.featuredExtra} />}
      <Cases data={detail.cases} />
      <Faq data={detail.faq} name={base.name} />
      <FinalCta cta={detail.finalCta} name={base.name} />
    </MouseParallax>
  )
}
