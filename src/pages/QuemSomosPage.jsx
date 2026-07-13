import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShieldCheck, Headset, Rocket, Award, ArrowRight } from 'lucide-react'
import { stats, values, environments, clients } from '../data/content'
import { paths, contato } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import PageHeader from '../components/layout/PageHeader'
import AnimatedCounter from '../components/ui/AnimatedCounter'

const pillars = [
  { icon: Award, title: '34 anos de história', text: 'Mais de três décadas resolvendo desafios de tecnologia para empresas.' },
  { icon: Headset, title: 'Suporte de verdade', text: 'Time próximo, que atende rápido e acompanha a implantação.' },
  { icon: Rocket, title: 'Inovação contínua', text: 'Portfólio sempre atualizado com as melhores tecnologias.' },
  { icon: ShieldCheck, title: 'Confiabilidade', text: '99,9% de disponibilidade e segurança em cada entrega.' },
]

export default function QuemSomosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quem somos"
        title="Tecnologia e confiança há mais de 34 anos"
        description="Somos uma empresa feita de gente que entende de tecnologia e de gente. Conectamos, protegemos e impulsionamos empresas de todos os portes por todo o país."
      />

      {/* História + foto da fachada */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
              Nossa <span className="text-gradient">história</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Há mais de três décadas a Zênite entrega soluções tecnológicas que fazem
              diferença no dia a dia das empresas. Começamos com telefonia e crescemos junto
              com a tecnologia — hoje somos referência em comunicação, segurança, gestão e
              mobilidade.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Já foram mais de 160 mil equipamentos fornecidos e milhares de clientes que
              confiam no nosso trabalho todos os dias. Nosso compromisso é simples: tecnologia
              que funciona, com gente de verdade do seu lado.
            </p>
          </motion.div>
          <motion.div variants={scaleIn} className="overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)]">
            <img
              src={environments[0].src}
              alt={environments[0].alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Números */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-14 sm:px-6">
        <motion.div
          {...reveal}
          variants={stagger(0.1)}
          className="mx-auto grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <p className="text-4xl font-bold text-gradient sm:text-5xl">
                <AnimatedCounter value={s.value} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--color-ink-muted)]">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Valores */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Nossos valores</span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
              O que nos move todos os dias
            </h2>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="flex gap-4 rounded-3xl border border-hairline bg-white p-6 shadow-[var(--shadow-soft)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-lg font-bold text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-ink)]">{v.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Pilares */}
      <section className="border-t border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => {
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

      {/* Ambientes */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Nossa casa</span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">Onde a gente trabalha</h2>
          </motion.div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {environments.map((env) => (
              <motion.div
                key={env.src}
                variants={scaleIn}
                className="overflow-hidden rounded-2xl border border-hairline shadow-[var(--shadow-soft)]"
              >
                <img src={env.src} alt={env.alt} loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Clientes */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-14 sm:px-6">
        <motion.div {...reveal} variants={stagger(0.06)} className="mx-auto max-w-6xl">
          <motion.p variants={fadeUp} className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
            Empresas que confiam na Zênite
          </motion.p>
          <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {clients.map((c) => (
              <motion.div key={c.name} variants={fadeUp} className="flex items-center justify-center">
                <img
                  src={c.logo}
                  alt={c.name}
                  loading="lazy"
                  className="max-h-16 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-3xl text-center">
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
            Quer a Zênite do seu lado?
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-[var(--color-ink-muted)]">
            Converse com a gente e descubra como podemos ajudar a sua empresa a crescer.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={paths.faleConosco}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 hover:bg-grape-600 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              Fale conosco
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={contato.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-brand-700"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
