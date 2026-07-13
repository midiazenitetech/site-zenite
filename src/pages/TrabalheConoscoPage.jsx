import { motion } from 'framer-motion'
import { Heart, TrendingUp, Users, Sparkles, Send } from 'lucide-react'
import { contato } from '../data/links'
import { fadeUp, stagger, reveal } from '../lib/motion'
import PageHeader from '../components/layout/PageHeader'

const perks = [
  { icon: TrendingUp, title: 'Crescimento real', text: 'Plano de carreira e capacitação constante em tecnologias de ponta.' },
  { icon: Users, title: 'Time que se ajuda', text: 'Um ambiente colaborativo onde a sua voz é ouvida de verdade.' },
  { icon: Heart, title: 'Propósito', text: 'Seu trabalho impacta milhares de empresas e pessoas todos os dias.' },
  { icon: Sparkles, title: 'Inovação', text: 'Espaço para experimentar, errar e criar soluções que fazem diferença.' },
]

const RESUME_MAIL = `mailto:${contato.email}?subject=${encodeURIComponent('Trabalhe Conosco — Envio de currículo')}`

export default function TrabalheConoscoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trabalhe conosco"
        title="Venha construir tecnologia com a gente"
        description="Estamos sempre em busca de pessoas curiosas, comprometidas e que gostam de resolver problemas de verdade. Se é você, queremos te conhecer."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className="rounded-3xl border border-hairline bg-white p-6 shadow-[var(--shadow-soft)]"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[var(--color-ink)]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{p.text}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <motion.div
          {...reveal}
          variants={stagger(0.1)}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-brand-700 px-6 py-14 text-center shadow-[var(--shadow-glow)] sm:px-12"
        >
          <div className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
          <motion.h2 variants={fadeUp} className="relative text-3xl font-bold text-white sm:text-4xl">
            Envie o seu currículo
          </motion.h2>
          <motion.p variants={fadeUp} className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Mande o seu currículo com uma breve apresentação. Vamos guardar com carinho e chamar
            quando surgir a oportunidade certa.
          </motion.p>
          <motion.div variants={fadeUp} className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={RESUME_MAIL}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Enviar por e-mail
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={contato.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
