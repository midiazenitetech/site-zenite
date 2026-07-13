import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Award } from 'lucide-react'
import { fadeUp, scaleIn, stagger, reveal } from '../../lib/motion'
import { contact } from '../../data/content'
import { paths } from '../../data/links'
import { Dots } from '../ui/Decor'

const fachada = '/assets/ambientes/fachada.png'
const recepcao = '/assets/ambientes/recepcao.png'
const sala = '/assets/ambientes/sala-de-reuniao.png'

export default function About() {
  return (
    <section id="quem-somos" className="px-4 py-24 sm:px-6 lg:py-32">
      <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Colagem de fotos dos ambientes */}
          <motion.div variants={scaleIn} className="relative order-2 grid grid-cols-2 gap-4 lg:order-1">
            {/* Acentos decorativos atrás da colagem */}
            <div className="pointer-events-none absolute -left-7 -top-7 hidden lg:block" aria-hidden="true"><Dots /></div>
            <span className="pointer-events-none absolute -bottom-5 -right-5 hidden h-20 w-20 rounded-2xl bg-accent-400/25 lg:block" aria-hidden="true" />
            <div className="col-span-2 overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)]">
              <img src={fachada} alt="Fachada da sede da Zênite Tech" loading="lazy" className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-soft)]">
              <img src={recepcao} alt="Recepção da Zênite Tech" loading="lazy" className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-soft)]">
              <img src={sala} alt="Sala de reunião da Zênite Tech" loading="lazy" className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="order-1 lg:order-2">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
              Institucional
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-5xl">
              Há mais de 34 anos <span className="text-gradient">antecipando o futuro</span> das
              organizações.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              A Zênite nasceu da telefonia e cresceu junto com a tecnologia. Ao longo de mais de
              três décadas, ajudamos milhares de empresas a se comunicar, se proteger e crescer
              com soluções que realmente funcionam.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Já foram mais de 160 mil equipamentos fornecidos. Nosso compromisso continua o
              mesmo: tecnologia inteligente, com gente de verdade do seu lado.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-3 rounded-2xl border border-hairline bg-white px-5 py-3 shadow-[var(--shadow-soft)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-white">
                  <Award className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-2xl font-bold text-gradient">+34 anos</span>
                  <span className="block text-xs font-medium text-[var(--color-ink-muted)]">de mercado</span>
                </span>
              </span>
              <Link
                to={paths.quemSomos}
                className="inline-flex items-center justify-center rounded-xl border border-hairline px-6 py-3 text-base font-semibold text-[var(--color-ink)] transition-all hover:-translate-y-0.5 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Conheça nossa história
              </Link>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-brand-700 px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Fale com a gente
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
