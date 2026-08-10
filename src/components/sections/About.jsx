import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'
import { stats, testimonials } from '../../data/content'
import { paths, social } from '../../data/links'
import { Dots } from '../ui/Decor'
import AnimatedCounter from '../ui/AnimatedCounter'

const gallery = [
  { src: '/assets/ambientes/fachada.webp', alt: 'Fachada da sede da Zênite Tech' },
  { src: '/assets/ambientes/recepcao.webp', alt: 'Recepção da Zênite Tech' },
  { src: '/assets/ambientes/sala-de-reuniao.webp', alt: 'Sala de reunião da Zênite Tech' },
]

// Posições da pilha: frente, meio, fundo. As fotos giram entre elas.
const POS = [
  { x: '0%', y: 0, rotate: -4, scale: 1, zIndex: 30 },
  { x: '9%', y: 26, rotate: 5, scale: 0.93, zIndex: 20 },
  { x: '-8%', y: 46, rotate: -7, scale: 0.86, zIndex: 10 },
]

// Um número herói (equipamentos entregues) e três de apoio.
const hero = stats[1]
const support = [stats[0], stats[2], stats[3]]
const videos = testimonials.slice(0, 3)

export default function About() {
  const [front, setFront] = useState(0)

  // Troca automática de lugar entre os cards; o clique também avança.
  useEffect(() => {
    const id = setInterval(() => setFront((f) => (f + 1) % gallery.length), 3600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="quem-somos" className="px-4 py-20 sm:px-6 lg:py-24">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
        {/* DOM: título → pilha → corpo. No mobile essa é a ordem visual (cards logo
            após o título). No desktop o grid recoloca: fotos à esquerda, texto à direita. */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-0">
          {/* Título */}
          <motion.div variants={fadeUp} className="lg:col-start-2 lg:row-start-1 lg:self-end">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
              Institucional
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
              Há mais de 34 anos <span className="text-gradient">antecipando o futuro</span> das
              organizações.
            </h2>
          </motion.div>

          {/* Catálogo de fotos: 3 cards sobrepostos que trocam de lugar.
              No mobile a pilha é mais estreita (max-w reduzido) para o leque
              rotacionado caber na largura da tela sem gerar rolagem lateral. */}
          <motion.div variants={scaleIn} className="relative mx-auto mb-7 w-full max-w-[15rem] sm:max-w-xs lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:mb-0 lg:max-w-md lg:self-center">
            {/* Acentos decorativos atrás da pilha */}
            <div className="pointer-events-none absolute -left-7 -top-7 z-0 hidden lg:block" aria-hidden="true"><Dots /></div>
            <span className="pointer-events-none absolute -bottom-5 -right-5 z-0 hidden h-20 w-20 rounded-2xl bg-accent-400/25 lg:block" aria-hidden="true" />
            <div className="relative aspect-[4/5]">
              {gallery.map((item, i) => {
                const slot = (i - front + gallery.length) % gallery.length
                return (
                  <motion.button
                    key={item.src}
                    type="button"
                    onClick={() => setFront((f) => (f + 1) % gallery.length)}
                    aria-label="Ver próxima foto dos ambientes da Zênite"
                    className="absolute inset-0 transform-gpu overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)] [backface-visibility:hidden] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                    style={{ willChange: 'transform', zIndex: POS[slot].zIndex }}
                    animate={{ x: POS[slot].x, y: POS[slot].y, rotate: POS[slot].rotate, scale: POS[slot].scale }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      draggable="false"
                      className="h-full w-full object-cover"
                    />
                  </motion.button>
                )
              })}
            </div>
          </motion.div>

          {/* Corpo: parágrafos + botão */}
          <motion.div variants={fadeUp} className="lg:col-start-2 lg:row-start-2 lg:mt-5 lg:self-start">
            <p className="text-lg leading-relaxed text-[var(--color-ink-muted)]">
              A Zênite nasceu da telefonia e cresceu junto com a tecnologia. Ao longo de mais de
              três décadas, ajudamos milhares de empresas a se comunicar, se proteger e crescer
              com soluções que realmente funcionam.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Já foram mais de 160 mil equipamentos fornecidos. Nosso compromisso continua o
              mesmo: tecnologia inteligente, com gente de verdade do seu lado.
            </p>

            <div className="mt-8">
              <Link
                to={paths.quemSomos}
                className="inline-flex items-center justify-center rounded-xl bg-brand-700 px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Conheça nossa história
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Indicadores: herói à esquerda, apoio à direita */}
        <div className="mt-16 grid overflow-hidden rounded-3xl bg-brand-700 text-white shadow-[var(--shadow-card)] lg:grid-cols-2">
          <div className="flex flex-col justify-center border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
            <p className="font-display text-6xl font-bold leading-none text-accent-400 sm:text-7xl">
              <AnimatedCounter value={hero.value} decimals={hero.decimals || 0} prefix={hero.prefix} suffix={hero.suffix} />
            </p>
            <p className="mt-4 max-w-sm text-lg font-semibold text-white">
              {hero.label}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
              Instalados e funcionando Brasil afora — de câmaras frias a catracas de escola.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {support.map((s) => (
              <div key={s.label} className="flex flex-col justify-center px-6 py-7 text-center sm:py-10">
                <p className="font-display text-4xl font-bold text-accent-400">
                  <AnimatedCounter value={s.value} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-200">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vídeos de clientes reais */}
        <motion.p variants={fadeUp} className="mt-16 text-lg font-semibold text-[var(--color-ink)]">
          Veja resultados na prática
        </motion.p>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {videos.map((t) => (
            <motion.a
              key={t.client}
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={scaleIn}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-all hover:border-brand-200 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={t.poster}
                  alt={`Depoimento ${t.client} — ${t.solution}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 grid place-items-center bg-brand-900/25 transition-colors group-hover:bg-brand-900/35">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-base font-bold text-[var(--color-ink)]">{t.client}</p>
                <p className="text-sm text-[var(--color-ink-muted)]">{t.segment} · {t.solution}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-8">
          <a
            href={social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-base font-semibold text-brand-700 hover:text-brand-600"
          >
            Ver todos os depoimentos no YouTube →
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
