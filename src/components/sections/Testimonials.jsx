import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { videoTestimonials } from '../../data/content'
import { fadeUp, stagger, reveal } from '../../lib/motion'
import PhotoScrim from '../ui/PhotoScrim'

// Cada card leva ao Reel do cliente no Instagram (abre em nova aba). Reels não
// embutem via iframe sem o script da Meta, então preferimos o link externo —
// autêntico, leve e sem dependências externas.
function VideoCard({ t }) {
  return (
    <div data-card className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-[300px]">
      <a
        href={t.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Assistir ao depoimento de ${t.name} no Instagram`}
        className="group block w-full text-left focus:outline-none"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-[var(--shadow-card)] ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[var(--shadow-glow)] group-focus-visible:ring-2 group-focus-visible:ring-accent-400">
          <img
            src={t.photo}
            alt={t.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            draggable="false"
          />
          <PhotoScrim />

          {/* Botão play que aparece no hover — indica que é clicável/vídeo */}
          <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="flex h-14 w-14 scale-90 items-center justify-center rounded-full bg-white/95 text-brand-700 opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
          </span>

          {/* Base: fala + rótulo */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[15px] font-semibold leading-snug text-white">
              “{t.quote}”
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-400">
              <Play className="h-3 w-3 fill-current" /> Ver no Instagram
            </span>
          </div>
        </div>
      </a>

      {/* Autoria fora do card */}
      <div className="mt-4 px-1">
        <p className="font-bold text-white">{t.name}</p>
        <p className="text-sm text-slate-400">
          — {t.role} · {t.org}
        </p>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  // Detecta as extremidades do slider para ocultar a seta correspondente.
  const updateEdges = () => {
    const el = trackRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setAtStart(scrollLeft <= 4)
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 4)
  }

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [])

  const scrollByCard = (dir) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('[data-card]')
    const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <section id="depoimentos" className="relative overflow-hidden bg-brand-800 px-4 py-20 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <motion.div variants={fadeUp} className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            Depoimentos
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Quem usa, recomenda.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
            Clientes reais de diferentes segmentos contam como a tecnologia da Zênite mudou o
            dia a dia das suas operações.
          </p>
        </motion.div>

        {/* Slider: trilho + setas centralizadas nas laterais.
            py generoso para o lift do hover não ser recortado pelo overflow. */}
        <motion.div variants={fadeUp} className="relative mt-12">
          <div
            ref={trackRef}
            onScroll={updateEdges}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto py-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {videoTestimonials.map((t) => (
              <VideoCard key={t.id} t={t} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Depoimento anterior"
            className={`absolute left-2 top-[42%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-brand-900/50 text-white backdrop-blur-md transition-all duration-300 hover:bg-brand-900/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 lg:left-0 lg:-translate-x-1/2 ${atStart ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Próximo depoimento"
            className={`absolute right-2 top-[42%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-brand-900/50 text-white backdrop-blur-md transition-all duration-300 hover:bg-brand-900/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 lg:right-0 lg:translate-x-1/2 ${atEnd ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
