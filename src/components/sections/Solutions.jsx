import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { solutions, highlightIds } from '../../data/content'
import { solutionLink } from '../../data/solutionDetails'
import { paths } from '../../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'
import { Dots } from '../ui/Decor'
import PhotoScrim from '../ui/PhotoScrim'

const MotionLink = motion.create(Link)
const byId = Object.fromEntries(solutions.map((s) => [s.id, s]))
const highlights = highlightIds.map((id) => byId[id]).filter(Boolean)

// Imagem de fundo de cada card destaque (a do dado, ou a melhor foto disponível
// para os que não têm `image`). ⚠️ avant-rh sem foto dedicada: usando a sala de
// reunião como provisório até o cliente enviar uma imagem da solução.
const CARD_IMG = {
  conciergia: '/assets/solucoes/whatsapp-ia-hero.webp',
  guardia: '/assets/solucoes/guardia-catraca-horizontal.png',
  'avant-rh': '/assets/ambientes/sala-de-reuniao.png',
  'avant-charge': '/assets/solucoes/carregador-veicular.png',
}

// Card único e uniforme: imagem preenchendo todo o fundo, filtro escuro + fade
// para legibilidade, e "Saiba mais" como botão preenchido.
function SolutionCard({ s }) {
  const img = CARD_IMG[s.id] || s.image
  return (
    <MotionLink
      to={solutionLink(s)}
      variants={scaleIn}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    >
      {/* imagem de fundo */}
      <img
        src={img}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        draggable="false"
      />
      {/* filtro/fade padrão do card (força centralizada em PhotoScrim) */}
      <PhotoScrim />

      {/* selo de destaque — apenas na GuardIA */}
      {s.id === 'guardia' && (
        <span className="absolute right-5 top-5 rounded-full bg-accent-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-900">
          Destaque
        </span>
      )}

      {/* conteúdo */}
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
}

export default function Solutions() {
  return (
    <section id="solucoes" className="relative overflow-hidden px-4 pb-24 pt-14 sm:px-6 lg:pb-32 lg:pt-20">
      <div className="pointer-events-none absolute right-6 top-14 hidden lg:block" aria-hidden="true"><Dots /></div>
      <div className="pointer-events-none absolute bottom-14 left-6 hidden lg:block" aria-hidden="true"><Dots /></div>
      <motion.div {...reveal} variants={stagger(0.08)} className="relative mx-auto max-w-6xl">
        <motion.div variants={fadeUp} className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Soluções
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
            Tudo o que você precisa para ter{' '}
            <span className="text-gradient">segurança, eficiência e controle.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--color-ink-muted)]">
            A Zênite reúne diversas soluções de tecnologia em uma única plataforma — pensadas
            para trabalhar juntas e simplificar a sua operação.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {highlights.map((s) => (
            <SolutionCard key={s.id} s={s} />
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-10 text-center">
          <Link
            to={paths.solucoes}
            className="group inline-flex items-center gap-2 rounded-xl border border-hairline bg-white px-6 py-3 text-base font-semibold text-brand-700 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Ver todas as soluções
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
