import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { stats, values, environments, clients, differentials } from '../data/content'
import { paths } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import { Dots, PlusMark, RadarPulse } from '../components/ui/Decor'
import { MouseParallax, Floaty } from '../components/ui/Parallax'
import CtaSection from '../components/sections/CtaSection'

// As quatro frentes atuais (fatos já afirmados na copy da marca).
const frentes = ['Comunicação', 'Segurança', 'Gestão', 'Mobilidade']

// Painel de indicadores (mesmo padrão da home): 1 número herói + 3 de apoio.
const indicadorHero = stats[1]
const indicadoresApoio = [stats[0], stats[2], stats[3]]
const badgeClientes = stats[2] // +2,8K clientes — badge flutuante do hero

// Cantos em "L" que emolduram a foto — mesmo acento gráfico dos Diferenciais.
function CornerMarks() {
  const base = 'pointer-events-none absolute h-9 w-9 border-accent-400'
  return (
    <div aria-hidden="true">
      <span className={`${base} left-5 top-5 rounded-tl-lg border-l-2 border-t-2`} />
      <span className={`${base} right-5 top-5 rounded-tr-lg border-r-2 border-t-2`} />
      <span className={`${base} bottom-5 left-5 rounded-bl-lg border-b-2 border-l-2`} />
      <span className={`${base} bottom-5 right-5 rounded-br-lg border-b-2 border-r-2`} />
    </div>
  )
}

export default function QuemSomosPage() {
  return (
    <>
      {/* Hero próprio da página (substitui o PageHeader padrão): split texto + foto da sede */}
      <section className="bg-aurora relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-20">
        <div className="grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
        <span className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[32rem] max-w-full -translate-x-1/2 rounded-full bg-accent-400/[0.08] blur-3xl" aria-hidden="true" />
        <RadarPulse className="left-[3%] top-28 hidden h-[26rem] w-[26rem] lg:block" ringClass="border-accent-400/30" />
        <MouseParallax className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
          <Floaty depth={22} amplitude={7} duration={11} className="left-[44%] top-[16%]"><PlusMark size={16} /></Floaty>
        </MouseParallax>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16"
        >
          {/* Texto */}
          <div>
            <motion.nav variants={fadeUp} aria-label="Trilha de navegação" className="flex items-center gap-1.5 text-sm text-[var(--color-ink-muted)]">
              <Link to={paths.home} className="hover:text-brand-700">Início</Link>
              <ChevronRight className="h-4 w-4 text-[var(--color-hairline)]" />
              <span className="font-medium text-brand-700">Quem somos</span>
            </motion.nav>

            <motion.span
              variants={fadeUp}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-[var(--shadow-soft)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              Parceiro de tecnologia há mais de 34 anos
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-5 text-balance text-4xl font-bold leading-[1.07] text-[var(--color-ink)] sm:text-5xl lg:text-6xl"
            >
              Gente que entende de <span className="text-gradient">tecnologia</span> e de <span className="text-gradient">gente</span>.
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Há mais de três décadas a Zênite conecta, protege e impulsiona empresas de todos os
              portes por todo o país — com tecnologia que funciona e gente de verdade do seu lado.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={paths.faleConosco}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-grape-500 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-grape-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grape-600"
              >
                Fale conosco
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to={paths.solucoes}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-hairline bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Conheça as soluções
              </Link>
            </motion.div>
          </div>

          {/* Foto da sede com molduras "L" + badge flutuante */}
          <motion.div variants={scaleIn} className="relative">
            <div className="pointer-events-none absolute -right-6 -top-6 z-0 hidden lg:block" aria-hidden="true"><Dots /></div>
            <div className="relative overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)]">
              <img
                src="/assets/ambientes/fachada.webp"
                alt="Fachada da sede da Zênite Tech"
                loading="eager"
                className="aspect-[4/3] h-full w-full object-cover"
              />
              <CornerMarks />
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-hairline bg-white/95 px-5 py-3.5 shadow-[var(--shadow-card)] backdrop-blur sm:block">
              <p className="font-display text-2xl font-bold text-brand-700">
                <AnimatedCounter value={badgeClientes.value} decimals={badgeClientes.decimals || 0} prefix={badgeClientes.prefix} suffix={badgeClientes.suffix} />
              </p>
              <p className="text-xs font-medium text-[var(--color-ink-muted)]">clientes atendidos</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 1 · Parceiras — logos de quem confia na Zênite (logo após o hero) */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-14 sm:px-6">
        <motion.div {...reveal} variants={stagger(0.06)} className="mx-auto max-w-6xl">
          <motion.h2 variants={fadeUp} className="text-center text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
            Parceiras que marcam história
          </motion.h2>
          <div className="mt-10 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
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

      {/* 2 · História — split texto + foto + chips das frentes atuais */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <motion.div variants={fadeUp}>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Nossa história</span>
            <h2 className="mt-3 text-balance text-3xl font-bold text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Começamos na telefonia e <span className="text-gradient">crescemos junto com a tecnologia</span>.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Há mais de três décadas a Zênite entrega soluções que fazem diferença no dia a dia
              das empresas. Nascemos da telefonia e evoluímos com o mercado — hoje somos referência
              em comunicação, segurança, gestão e mobilidade.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              Já foram mais de 160 mil equipamentos fornecidos e milhares de clientes que confiam
              no nosso trabalho todos os dias. O compromisso continua o mesmo: tecnologia que
              funciona, com gente de verdade do seu lado.
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
                Onde atuamos hoje
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {frentes.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-hairline bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-[var(--shadow-soft)]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={scaleIn} className="relative">
            <div className="pointer-events-none absolute -left-6 -top-6 z-0 hidden lg:block" aria-hidden="true"><Dots /></div>
            <div className="relative overflow-hidden rounded-3xl border border-hairline shadow-[var(--shadow-card)]">
              <img
                src="/assets/ambientes/letreiro-fachada.webp"
                alt="Letreiro na fachada da Zênite Tech"
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
              <CornerMarks />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3 · Indicadores — painel navy (número herói + 3 de apoio) */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Nossa escala</span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
              Números que sustentam a confiança
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 grid overflow-hidden rounded-3xl bg-brand-700 text-white shadow-[var(--shadow-card)] lg:grid-cols-2"
          >
            <div className="flex flex-col justify-center border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="font-display text-6xl font-bold leading-none text-accent-400 sm:text-7xl">
                <AnimatedCounter value={indicadorHero.value} decimals={indicadorHero.decimals || 0} prefix={indicadorHero.prefix} suffix={indicadorHero.suffix} />
              </p>
              <p className="mt-4 max-w-sm text-lg font-semibold text-white">{indicadorHero.label}</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
                Instalados e funcionando Brasil afora — de câmaras frias a catracas de escola.
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {indicadoresApoio.map((s) => (
                <div key={s.label} className="flex flex-col justify-center px-6 py-7 text-center sm:py-10">
                  <p className="font-display text-4xl font-bold text-accent-400">
                    <AnimatedCounter value={s.value} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-200">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 4 · Valores — cards numerados */}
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
                className="flex gap-4 rounded-3xl border border-hairline bg-white p-6 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-card)]"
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

      {/* 5 · Diferenciais — "parceiro, não fornecedor" (split imagem + lista) */}
      <section className="border-y border-hairline bg-surface-soft px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.1)} className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            className="grid overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-card)] lg:grid-cols-2"
          >
            <div className="relative min-h-[18rem] lg:min-h-full">
              <img
                src="/assets/diferenciais/aperto-de-mao-corporativo.webp"
                alt="Aperto de mãos entre parceiros de negócio"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <CornerMarks />
            </div>

            <div className="p-8 sm:p-10 lg:p-12">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Como trabalhamos</span>
              <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
                Um parceiro de tecnologia, não mais um fornecedor.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                A gente <strong className="font-semibold text-[var(--color-ink-soft)]">não entrega
                uma caixa e some</strong>. Acompanhamos a sua operação de perto, do primeiro contato
                ao suporte do dia a dia.
              </p>

              <ul className="mt-8 space-y-5">
                {differentials.map((d) => {
                  const Icon = d.icon
                  return (
                    <li key={d.title} className="flex gap-3.5">
                      <span className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true">
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>
                      <p className="text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                        <strong className="font-bold text-[var(--color-ink)]">{d.title}.</strong>{' '}
                        {d.text}
                      </p>
                    </li>
                  )
                })}
              </ul>

              <Link
                to={paths.solucoes}
                className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Conheça as soluções
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 6 · Nossa casa — galeria de ambientes reais da sede */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Nossa casa</span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">Onde a gente trabalha</h2>
            <p className="mt-4 text-lg text-[var(--color-ink-muted)]">
              Uma estrutura de verdade, com um time por perto para atender quando você precisa.
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {environments.map((env) => (
              <motion.div
                key={env.src}
                variants={scaleIn}
                className="overflow-hidden rounded-2xl border border-hairline shadow-[var(--shadow-soft)]"
              >
                <img src={env.src} alt={env.alt} loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7 · CTA final — reaproveita a seção premium (navy + contatos) */}
      <CtaSection />
    </>
  )
}
