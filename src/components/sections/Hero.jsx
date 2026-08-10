import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Clock, CalendarCheck2, LogIn, ScanFace } from 'lucide-react'
import { fadeUp, stagger } from '../../lib/motion'
import { paths } from '../../data/links'
import Brands from './Brands'
import { MouseParallax, Floaty } from '../ui/Parallax'
import { Dots, PlusMark, RadarPulse } from '../ui/Decor'

const HERO_IMG = '/assets/hero/mockups-hero-home-zenite.webp'
// Dimensões do arquivo. Vão nos atributos width/height da <img> para o navegador
// reservar o espaço e não empurrar o resto da página quando a imagem carrega.
const HERO_IMG_W = 1600
const HERO_IMG_H = 999

// Card flutuante de notificação — mesma linguagem dos "selos" das ilustrações de
// solução (card branco + chip navy com ícone ciano), agora em HTML sobre os
// mockups de celular do hero. Cada um espelha uma solução real da Zênite.
function FloatCard({ icon: Icon, title, subtitle, live = false }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-hairline bg-white/95 px-3.5 py-2.5 shadow-[var(--shadow-card)] backdrop-blur">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-accent-400">
        {live && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-accent-400/40"
            animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <Icon className="relative h-4.5 w-4.5" strokeWidth={2.2} />
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-tight text-[var(--color-ink)]">{title}</p>
        <p className="mt-0.5 text-[11px] leading-tight text-[var(--color-ink-muted)]">{subtitle}</p>
      </div>
    </div>
  )
}

// Curvas sinuosas tracejadas com o tracejado "correndo" ao longo da curva
// (animação de strokeDashoffset) — MESMO elemento usado no hero das páginas de
// solução (HeroGrafismos em SolucaoDetalhePage). Copiado tal e qual: SVG
// full-área, uma curva à esquerda e outra à direita, correndo em sentidos opostos.
function DashCurves() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block" aria-hidden="true">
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
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)

  // Parallax mais evidente: a imagem sobe até a altura do topo dos botões ao rolar.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0px', '-120px'])
  const glowY = useTransform(scrollYProgress, [0, 1], ['0px', '80px'])

  return (
    <section
      ref={ref}
      id="topo"
      className="bg-aurora relative overflow-hidden pt-28 pb-6 sm:pt-32 lg:pt-32"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.span
        style={reduce ? undefined : { y: glowY }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] max-w-full -translate-x-1/2 rounded-full bg-accent-400/[0.08] blur-3xl"
        aria-hidden="true"
      />

      {/* Radar grande e centralizado atrás do título — mesmo uso da página de
          solução (RadarPulse sem props: default grande/centralizado). */}
      <RadarPulse />

      {/* Curvas sinuosas tracejadas "correndo" — mesmo elemento do hero das
          páginas de solução (ver DashCurves). Só desktop, atrás do conteúdo. */}
      <DashCurves />

      {/* Camada de motion decorativo — poucos ícones, mais ilustrativo,
          reagindo ao mouse. Só desktop, atrás do conteúdo. */}
      <MouseParallax className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        <Floaty depth={26} amplitude={8} duration={10} className="right-[11%] top-[19%]"><PlusMark size={18} /></Floaty>
        <Floaty depth={18} amplitude={7} duration={12} className="bottom-[40%] left-[9%]"><Dots /></Floaty>
      </MouseParallax>

      {/* Conteúdo textual — centralizado (padrão da seção de Soluções) */}
      <motion.div
        variants={stagger(0.12, 0.05)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6"
      >
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-[var(--shadow-soft)]"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
          </span>
          Parceiro de tecnologia há mais de 34 anos
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="mx-auto mt-7 max-w-4xl text-balance font-bold leading-[1.08] tracking-tight text-[var(--color-ink)] text-[clamp(2.2rem,4.6vw,3.25rem)]"
        >
          Tecnologia que <span className="text-brand-600">protege</span>,{' '}
          <span className="text-brand-600">conecta</span> e{' '}
          <span className="text-brand-600">simplifica</span> o seu dia a dia.
        </motion.h1>

        {/* Mobile: os mockups dos apps aparecem logo após o título (o desktop usa
            o bloco maior abaixo, com os cards flutuantes). PNG com fundo
            transparente — funde no aurora sem costura. */}
        <motion.img
          variants={fadeUp}
          src={HERO_IMG}
          alt=""
          aria-hidden="true"
          draggable="false"
          // Dimensões reais do arquivo: o navegador reserva o espaço antes de a
          // imagem chegar (sem isso o conteúdo abaixo "pula"). É o elemento de
          // LCP da página, por isso a prioridade alta em vez de lazy.
          width={HERO_IMG_W}
          height={HERO_IMG_H}
          fetchPriority="high"
          decoding="async"
          className="mx-auto mt-8 block w-full max-w-md select-none lg:hidden"
        />

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg"
        >
          A Zênite reúne segurança, comunicação e gestão em uma só plataforma —
          com tecnologia inteligente e gente de verdade do seu lado.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={paths.solucoes}
            className="group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-grape-500 px-8 py-4 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600 sm:w-auto"
          >
            Conheça as Soluções
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to={paths.faleConosco}
            className="group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-hairline bg-white px-8 py-4 text-base font-semibold text-brand-700 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5 text-accent-500" />
            Fale com um especialista
          </Link>
        </motion.div>
      </motion.div>

      {/* Mockups de celular (área de segurança, largura do menu). À FRENTE (z-20)
          e `pointer-events-none` (não bloqueia os botões). O parallax a faz subir
          ao rolar. Ao redor, cards flutuantes espelhando soluções reais da Zênite
          (mesma linguagem dos "selos" das ilustrações). Só no desktop. */}
      <div className="pointer-events-none relative z-20 mt-8 hidden px-80 lg:block">
        <MouseParallax className="relative mx-auto max-w-3xl">
          <motion.img
            src={HERO_IMG}
            alt=""
            aria-hidden="true"
            style={reduce ? undefined : { y: imgY }}
            width={HERO_IMG_W}
            height={HERO_IMG_H}
            fetchPriority="high"
            decoding="async"
            className="block w-full select-none"
            draggable="false"
          />

          {/* ConciergIA — chatbot agendando consulta (celular da esquerda) */}
          <Floaty depth={30} amplitude={11} duration={7} delay={0.2} className="right-full mr-4 top-[40%] w-56">
            <FloatCard icon={CalendarCheck2} title="Consulta agendada" subtitle="ConciergIA · amanhã, 14h" />
          </Floaty>

          {/* Avant RH — ponto registrado por reconhecimento facial */}
          <Floaty depth={22} amplitude={9} duration={8} delay={0.5} className="right-full mr-4 top-[8%] w-52">
            <FloatCard icon={Clock} title="Ponto registrado" subtitle="Avant RH · hoje, 07:58" live />
          </Floaty>

          {/* GuardIA Condomínio — entrada de morador autorizada */}
          <Floaty depth={24} amplitude={9} duration={7.5} delay={0.35} className="left-full ml-4 top-[10%] w-64">
            <FloatCard icon={LogIn} title="Entrada autorizada" subtitle="GuardIA · Morador · Apto 301" />
          </Floaty>

          {/* GuardIA Escola — aluno reconhecido na catraca da portaria */}
          <Floaty depth={30} amplitude={11} duration={6.5} delay={0.6} className="left-full ml-4 top-[48%] w-60">
            <FloatCard icon={ScanFace} title="Passagem registrada" subtitle="GuardIA Escola · catraca, 07:12" live />
          </Floaty>
        </MouseParallax>
      </div>

      {/* Slider de marcas — logo após a imagem, SEM fundo (sem divisória). */}
      <div className="relative z-10 mt-6 lg:mt-8">
        <Brands />
      </div>
    </section>
  )
}
