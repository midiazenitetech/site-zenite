import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Mail } from 'lucide-react'
import { contact } from '../../data/content'
import { paths } from '../../data/links'
import { fadeUp, stagger, reveal } from '../../lib/motion'
import { Dots, RadarPulse } from '../ui/Decor'

const bg = '/assets/ambientes/recepcao.webp'

export default function CtaSection() {
  return (
    <section id="contato" className="px-4 py-24 sm:px-6">
      <motion.div
        {...reveal}
        variants={stagger(0.12)}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-20 text-center shadow-[var(--shadow-glow)] sm:px-12 lg:py-24"
      >
        {/* Foto corporativa desfocada + overlay navy */}
        <img
          src={bg}
          alt=""
          aria-hidden="true"
          // Fundo decorativo do fim da página, desfocado e coberto por um véu de
          // 85%: não precisa competir com o conteúdo da primeira tela.
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-105 object-cover blur-[2px]"
        />
        <div className="absolute inset-0 bg-brand-900/85" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-grape-500/25 blur-3xl"
          aria-hidden="true"
        />
        <RadarPulse
          className="left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2"
          ringClass="border-accent-400/30"
        />
        <div className="pointer-events-none absolute left-6 bottom-6 hidden lg:block" aria-hidden="true"><Dots tone="dark" /></div>
        <div className="pointer-events-none absolute right-6 top-6 hidden lg:block" aria-hidden="true"><Dots tone="dark" /></div>

        <motion.h2
          variants={fadeUp}
          className="relative mx-auto max-w-2xl text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
        >
          Pronto para evoluir o seu dia a dia?
        </motion.h2>
        <motion.p variants={fadeUp} className="relative mx-auto mt-5 max-w-xl text-lg text-slate-200">
          Converse com um especialista da Zênite e descubra a combinação de soluções certa para
          a sua organização. Sem compromisso.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            to={paths.solucoes}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Conhecer Soluções
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to={paths.faleConosco}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Falar com Especialista
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="relative mt-10 flex flex-col items-center justify-center gap-4 text-slate-200 sm:flex-row sm:gap-8"
        >
          <a href={contact.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
            <Phone className="h-5 w-5 text-accent-400" />
            <span className="font-medium">{contact.phone}</span>
          </a>
          <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-white">
            <Mail className="h-5 w-5 text-accent-400" />
            <span className="font-medium">{contact.email}</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
