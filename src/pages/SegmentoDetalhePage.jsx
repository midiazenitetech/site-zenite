import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, ChevronRight, ChevronDown, MessageCircle, Quote, Send } from 'lucide-react'
import { allSolutions } from '../data/content'
import { segmentDetails } from '../data/segmentDetails'
import { solutionLink } from '../data/solutionDetails'
import { paths, contato, whatsappComTexto } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import { MouseParallax, Floaty } from '../components/ui/Parallax'
import { RadarPulse, PlusMark, Dots } from '../components/ui/Decor'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import PhotoScrim from '../components/ui/PhotoScrim'
import Brands from '../components/sections/Brands'

const solutionById = Object.fromEntries(allSolutions.map((s) => [s.id, s]))
const MotionLink = motion.create(Link)

// Imagem de fundo dos cards de solução recomendada (contexto condomínio).
const SOLUTION_IMG = {
  guardia: '/assets/solucoes/guardia-catraca-horizontal.png',
  conciergia: '/assets/solucoes/whatsapp-ia-hero.webp',
  'avant-charge': '/assets/solucoes/carregador-veicular.png',
  'predio-inteligente': '/assets/solucoes/predio-painel.webp',
}

// Máscaras de fade do depoimento em destaque (mesmo padrão das páginas de solução).
const BOTTOM_FADE = 'linear-gradient(to top, transparent 0%, #000 52%)'
const SIDE_FADE = 'linear-gradient(to right, transparent 0%, #000 32%, #000 85%, transparent 100%)'

/* ---------- CTAs reutilizados ---------- */
function CtaButtons({ light = false, primaryLabel = 'Peça um diagnóstico gratuito', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 sm:flex-row ${className}`}>
      <Link
        to={paths.faleConosco}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600 sm:w-auto"
      >
        {primaryLabel}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </Link>
      <a
        href={contato.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={
          light
            ? 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto'
            : 'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto'
        }
      >
        <MessageCircle className={`h-5 w-5 ${light ? 'text-accent-400' : 'text-accent-500'}`} />
        Falar no WhatsApp
      </a>
    </div>
  )
}

/* ---------- 1 · Hero ---------- */
function Hero({ name, hero }) {
  return (
    <section className="bg-aurora relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-24">
      <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <span className="pointer-events-none absolute -top-44 left-1/2 h-96 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-accent-400/10 blur-3xl" aria-hidden="true" />
      <RadarPulse className="left-[6%] top-24 hidden h-[26rem] w-[26rem] lg:block" ringClass="border-accent-400/35" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <motion.div variants={stagger(0.12)} initial="hidden" animate="visible" className="text-center lg:text-left">
          <motion.nav variants={fadeUp} aria-label="Trilha de navegação" className="flex items-center justify-center gap-1.5 text-sm text-[var(--color-ink-muted)] lg:justify-start">
            <Link to={paths.home} className="hover:text-brand-700">Início</Link>
            <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
            <Link to={paths.segmentos} className="hover:text-brand-700">Segmentos</Link>
            <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
            <span className="font-medium text-brand-700">{name}</span>
          </motion.nav>

          <motion.h1 variants={fadeUp} className="mt-6 text-4xl font-bold leading-[1.08] text-[var(--color-ink)] sm:text-5xl lg:text-[3.5rem]">
            {hero.titleLead}
            <span className="text-gradient">{hero.titleAccent}</span>
          </motion.h1>

          <motion.div variants={scaleIn} className="mx-auto mt-7 w-full max-w-md lg:hidden">
            <HeroImage hero={hero} />
          </motion.div>

          <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-ink-muted)] lg:mx-0">{hero.subtitle}</motion.p>

          <motion.div variants={fadeUp} className="mt-8">
            <CtaButtons className="lg:justify-start" />
          </motion.div>
        </motion.div>

        <motion.div variants={scaleIn} initial="hidden" animate="visible" className="relative hidden lg:block">
          <HeroImage hero={hero} withPills />
        </motion.div>
      </div>
    </section>
  )
}

function HeroImage({ hero, withPills = false }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)]">
        <img src={hero.image} alt={hero.imageAlt} loading="eager" className="aspect-[4/3] h-full w-full object-cover" />
      </div>
      {withPills && (
        <MouseParallax className="pointer-events-none absolute inset-0">
          <PlusMark size={18} />
          {hero.pills.map((p, i) => (
            <Floaty key={p.label} depth={24 + i * 6} amplitude={8} duration={8 + i} className={`absolute ${p.className}`}>
              <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-brand-700 shadow-[var(--shadow-card)]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
                {p.label}
              </span>
            </Floaty>
          ))}
        </MouseParallax>
      )}
    </div>
  )
}

/* ---------- 2 · Marcas (marquee) ---------- */
function BrandsBand() {
  return (
    <section className="border-b border-hairline bg-white py-10 sm:py-12">
      <Brands />
    </section>
  )
}

/* ---------- 3 · Bento "em resumo" ---------- */
function SummaryBento({ summary }) {
  return (
    <section className="border-b border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-20">
      <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            {summary.titleLead}<span className="text-gradient">{summary.titleAccent}</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:aspect-[2.7/1] sm:grid-cols-[2fr_1.5fr_1fr] sm:grid-rows-2 lg:aspect-[3/1]">
          {/* Col 1 — imagem grande */}
          <motion.div variants={fadeUp} className="aspect-video overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] sm:col-start-1 sm:row-span-2 sm:aspect-auto sm:h-full">
            <img src={summary.image} alt={summary.imageAlt} loading="lazy" className="h-full w-full object-cover" />
          </motion.div>

          {/* Col 2 linha 1 — métrica de economia (destaque navy) */}
          <motion.div variants={fadeUp} className="flex flex-col justify-center rounded-2xl bg-brand-700 p-5 text-white sm:col-start-2 sm:row-start-1 sm:min-h-0">
            <p className="font-display text-3xl font-bold text-accent-400 lg:text-4xl">
              <AnimatedCounter value={summary.metricA.value} prefix={summary.metricA.prefix || ''} suffix={summary.metricA.suffix || ''} />
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug">{summary.metricA.label}</p>
            {summary.metricA.note && <p className="mt-0.5 text-xs text-slate-300">({summary.metricA.note})</p>}
          </motion.div>

          {/* Col 2 linha 2 — métrica de rastreabilidade (branco) */}
          <motion.div variants={fadeUp} className="flex flex-col justify-center rounded-2xl border border-hairline bg-white p-5 sm:col-start-2 sm:row-start-2 sm:min-h-0">
            <p className="font-display text-3xl font-bold text-gradient lg:text-4xl">
              <AnimatedCounter value={summary.metricB.value} prefix={summary.metricB.prefix || ''} suffix={summary.metricB.suffix || ''} />
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug text-[var(--color-ink)]">{summary.metricB.label}</p>
          </motion.div>

          {/* Col 3 — imagem vertical */}
          <motion.div variants={fadeUp} className="aspect-square overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] sm:col-start-3 sm:row-span-2 sm:aspect-auto sm:h-full">
            <img src={summary.imageVertical} alt={summary.imageVerticalAlt} loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

/* ---------- 4 · Por que a Zênite (split imagem + lista) ---------- */
function WhySplit({ why }) {
  return (
    <section className="border-b border-hairline bg-white px-4 py-16 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Imagem (topo no mobile, direita no desktop) */}
        <motion.div variants={scaleIn} className="relative order-1 lg:order-2">
          <div className="overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)]">
            <img src={why.image} alt={why.imageAlt} loading="lazy" className="aspect-[4/5] h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-brand-900 px-5 py-4 text-left shadow-[var(--shadow-card)] lg:block">
            <p className="font-display text-2xl font-bold text-accent-400">+34 anos</p>
            <p className="text-xs font-medium text-slate-300">entregando tecnologia</p>
          </div>
        </motion.div>

        {/* Texto + lista de features */}
        <div className="order-2 lg:order-1">
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            {why.titleLead}<span className="text-gradient">{why.titleAccent}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">{why.intro}</motion.p>

          <div className="mt-8 divide-y divide-hairline">
            {why.items.map((it) => {
              const Icon = it.icon
              return (
                <motion.div key={it.title} variants={fadeUp} className="group flex items-start gap-4 py-5 first:pt-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white transition-colors group-hover:bg-accent-500">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-ink)]">{it.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{it.text}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ---------- 5 · Soluções recomendadas (cards com imagem de fundo) ---------- */
function SolutionsShowcase({ nameSingular, ids }) {
  const recs = ids.map((id) => solutionById[id]).filter(Boolean)
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-24">
      <div className="pointer-events-none absolute right-6 top-14 hidden lg:block" aria-hidden="true"><Dots /></div>
      <motion.div {...reveal} variants={stagger(0.08)} className="relative mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            As soluções ideais para o seu <span className="text-gradient">{nameSingular}</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">
            Combine conforme o porte e a necessidade do empreendimento — e aprofunde em cada página.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {recs.map((s) => {
            const img = SOLUTION_IMG[s.id] || s.image
            return (
              <MotionLink
                key={s.id}
                to={solutionLink(s)}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" draggable="false" />
                <PhotoScrim />
                <div className="relative p-6 lg:p-7">
                  <h3 className="text-2xl font-bold text-white">{s.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent-400">{s.title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/85">{s.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-brand-900 shadow-[var(--shadow-soft)] transition-all group-hover:gap-3 group-hover:bg-accent-400">
                    Saiba mais <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </MotionLink>
            )
          })}
        </div>

        <motion.div variants={fadeUp} className="mt-10 text-center">
          <Link to={paths.solucoes} className="group inline-flex items-center justify-center gap-2 rounded-xl border border-hairline bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]">
            Ver todas as soluções
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ---------- 6 · Como trabalhamos (timeline zigue-zague) ---------- */
function ProcessTimeline({ process }) {
  return (
    <section className="border-b border-hairline bg-white px-4 py-16 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-4xl">
        <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">{process.title}</h2>
        </motion.div>

        <div className="relative mt-14 space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-hairline md:before:mx-auto md:before:translate-x-0">
          {process.steps.map((st, i) => {
            const Icon = st.icon
            return (
              <motion.div
                key={st.title}
                variants={fadeUp}
                className="group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse"
              >
                <span className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white shadow-[var(--shadow-soft)] ring-4 ring-white md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="w-[calc(100%-4rem)] rounded-2xl border border-hairline bg-white p-5 shadow-[var(--shadow-soft)] md:w-[calc(50%-2.75rem)]">
                  <p className="font-display text-sm font-bold text-brand-300">Etapa {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-lg font-bold text-[var(--color-ink)]">{st.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{st.text}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}

/* ---------- 7 · Depoimento em destaque (foto + citação) ---------- */
function FeaturedTestimonial({ t }) {
  return (
    <section className="relative overflow-hidden bg-brand-900">
      {/* Mobile: foto no topo */}
      <div className="h-60 w-full sm:h-72 md:h-80 lg:hidden" aria-hidden="true">
        <img src={t.photo} alt="" loading="lazy" className="h-full w-full object-cover object-[center_40%]" style={{ maskImage: BOTTOM_FADE, WebkitMaskImage: BOTTOM_FADE }} />
      </div>
      {/* Desktop: foto à direita */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] max-w-[820px] lg:block" aria-hidden="true">
        <img src={t.photo} alt="" loading="lazy" className="h-full w-full object-cover object-[70%_center]" style={{ maskImage: SIDE_FADE, WebkitMaskImage: SIDE_FADE }} />
      </div>
      <motion.div {...reveal} variants={stagger(0.08)} className="relative z-10 mx-auto -mt-14 max-w-6xl px-4 pb-14 sm:-mt-16 sm:px-6 sm:pb-16 lg:mt-0 lg:flex lg:min-h-[26rem] lg:items-center lg:pb-20 lg:pt-20">
        <motion.figure variants={fadeUp} className="relative mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-lg lg:text-left">
          <span aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none font-display text-[8rem] font-bold leading-none text-white/10 sm:-top-12 sm:text-[9rem] lg:left-0 lg:translate-x-0"><Quote className="h-24 w-24" /></span>
          <blockquote className="relative pt-10 text-2xl font-semibold leading-snug text-white sm:pt-12 sm:text-3xl">“{t.quote}”</blockquote>
          <span className="mx-auto mt-7 block h-1 w-12 rounded-full bg-accent-400 lg:mx-0" aria-hidden="true" />
          <figcaption className="mt-5">
            <p className="font-bold text-white">{t.name}</p>
            <p className="text-sm text-accent-400">{t.role}</p>
          </figcaption>
        </motion.figure>
      </motion.div>
    </section>
  )
}

/* ---------- 8 · FAQ (idêntico ao das páginas de solução) ---------- */
// Em telas de toque, animar a altura do acordeão derruba o frame rate — expande
// instantâneo nesses aparelhos e mantém a animação suave no desktop.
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
        <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-180 bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'}`}>
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: COARSE_POINTER ? 0 : 0.25, ease: 'easeOut' }}>
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// Caixa "tire suas dúvidas": placeholder com efeito de digitação; o envio abre o
// WhatsApp da Zênite com o texto já preenchido, prefixado pelo segmento de origem.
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
    window.open(whatsappComTexto(`*Segmento ${name}* - ${texto}`), '_blank', 'noopener,noreferrer')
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

function Faq({ faq, name }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="border-y border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            {faq.title}<span className="text-gradient">{faq.titleAccent}</span>{faq.titleTail}
          </h2>
        </motion.div>
        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
          {faq.items.map((item, i) => (
            <FaqItem key={item.q} item={item} id={`faq-item-${i}`} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
        <WhatsAppAsk ask={faq.ask} name={name} />
      </motion.div>
    </section>
  )
}

/* ---------- 9 · CTA final ---------- */
function FinalCta({ cta }) {
  return (
    <section className="relative overflow-hidden bg-brand-900 px-4 py-20 sm:px-6">
      <RadarPulse className="left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2" ringClass="border-accent-400/25" />
      <Floaty depth={18} amplitude={8} duration={11} className="left-[10%] top-[22%] hidden lg:block"><Dots tone="dark" /></Floaty>
      <motion.div {...reveal} variants={stagger(0.1)} className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.h2 variants={fadeUp} className="text-3xl font-bold text-white sm:text-4xl">{cta.title}</motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-slate-300">{cta.subtitle}</motion.p>
        <motion.div variants={fadeUp} className="mt-8"><CtaButtons light /></motion.div>
      </motion.div>
    </section>
  )
}

/* ---------- Página ---------- */
export default function SegmentoDetalhePage() {
  const { slug } = useParams()
  const data = segmentDetails[slug]
  if (!data) return <Navigate to={paths.segmentos} replace />

  return (
    <div key={slug}>
      <Hero name={data.name} hero={data.hero} />
      <BrandsBand />
      <SummaryBento summary={data.summary} />
      <WhySplit why={data.why} />
      <SolutionsShowcase nameSingular={data.nameSingular} ids={data.solutions} />
      <ProcessTimeline process={data.process} />
      <FeaturedTestimonial t={data.testimonial} />
      <Faq faq={data.faq} name={data.name} />
      <FinalCta cta={data.cta} />
    </div>
  )
}
