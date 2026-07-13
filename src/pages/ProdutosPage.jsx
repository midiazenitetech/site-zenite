import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { allSolutions } from '../data/content'
import { paths, contato } from '../data/links'
import { fadeUp, scaleIn, stagger, reveal } from '../lib/motion'
import PageHeader from '../components/layout/PageHeader'

const MotionLink = motion.create(Link)

// Produtos com imagem no acervo funcionam como vitrine de produto.
const showcase = allSolutions.filter((s) => s.image)

export default function ProdutosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Produtos"
        title="Tecnologia pronta para instalar"
        description="Do hardware ao software, reunimos os produtos que fazem a sua operação funcionar melhor — com implantação e suporte da Zênite."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...reveal} variants={stagger(0.08)} className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((p) => (
              <MotionLink
                key={p.id}
                to={p.href}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
              >
                <div className="bg-brand-50">
                  <img src={p.image} alt={`${p.name} — ${p.title}`} loading="lazy" className="h-48 w-full object-contain p-5" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-[var(--color-ink)]">{p.name}</h3>
                  <p className="text-sm font-medium text-[var(--color-ink-soft)]">{p.title}</p>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">{p.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                    Falar sobre
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </MotionLink>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-hairline bg-surface-soft p-7 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-xl font-bold text-[var(--color-ink)]">Procurando algo específico?</h2>
              <p className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
                Veja o portfólio completo de soluções ou fale com um especialista.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <Link
                to={paths.solucoes}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Ver soluções
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={contato.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-brand-50"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
