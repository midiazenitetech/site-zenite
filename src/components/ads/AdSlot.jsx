// AdSlot — o espaço de anúncio. Resolve QUAL campanha exibir (ou recebe pronta),
// escolhe a arte do formato certo para mobile e para desktop e mantém a altura
// reservada antes de a imagem carregar (sem "pulo" de layout ao rolar).
//
// Suporta jpg, png, webp e GIF animado: o criativo é uma <img> comum, então
// qualquer formato que o navegador exiba funciona, inclusive gif com animação.

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AD_FORMATS, AD_SLOTS, medidaDoFormato } from '../../data/ads/formats'
import { escolherAnuncio } from '../../lib/ads'
import HouseCreative from './HouseCreative'

/* -------- Medição (opcional): só registra se houver dataLayer no site -------- */
function useAdMetrics(campanha, slotId) {
  const ref = useRef(null)
  const jaViu = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !campanha || typeof IntersectionObserver === 'undefined') return undefined

    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting || jaViu.current) return
        jaViu.current = true
        window.dataLayer?.push({
          event: 'anuncio_visivel',
          anuncio_id: campanha.id,
          anuncio_posicao: slotId,
        })
        obs.disconnect()
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [campanha, slotId])

  return ref
}

/* -------- Uma "face" do anúncio: a arte de um formato específico -------- */
function AdFace({ campanha, formatoId, className = '', prioritario = false }) {
  const formato = AD_FORMATS[formatoId]
  if (!formato) return null

  const arte = campanha.criativos?.[formatoId]

  return (
    <div
      className={`overflow-hidden rounded-2xl ${className}`}
      style={{ aspectRatio: `${formato.w} / ${formato.h}` }}
    >
      {arte ? (
        <img
          src={arte}
          alt={campanha.alt || campanha.titulo}
          width={formato.w}
          height={formato.h}
          loading={prioritario ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <HouseCreative campanha={campanha} formatoId={formatoId} />
      )}
    </div>
  )
}

/* -------- Envelope de link: rota interna via SPA, externo em nova aba -------- */
function AdLink({ campanha, slotId, className, children }) {
  const registrarClique = () => {
    window.dataLayer?.push({
      event: 'anuncio_clique',
      anuncio_id: campanha.id,
      anuncio_posicao: slotId,
    })
  }

  const externo = /^https?:\/\//.test(campanha.href)
  const rotulo = `${campanha.nome} — anúncio`

  if (externo) {
    return (
      <a
        href={campanha.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={rotulo}
        onClick={registrarClique}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={campanha.href} aria-label={rotulo} onClick={registrarClique} className={className}>
      {children}
    </Link>
  )
}

/**
 * @param {string}  slot        chave de AD_SLOTS ('post-topo', 'post-lateral-topo', ...)
 * @param {object} [campanha]   campanha já escolhida (evita repetir na mesma página)
 * @param {object} [post]       post atual — direciona o anúncio
 * @param {string} [categoria]  categoria ativa, quando não há post
 * @param {boolean}[prioritario] carrega a arte imediatamente (use só acima da dobra)
 */
export default function AdSlot({
  slot,
  campanha: campanhaRecebida,
  post,
  categoria,
  prioritario = false,
  className = '',
}) {
  const config = AD_SLOTS[slot]
  const campanha = campanhaRecebida ?? escolherAnuncio({ post, categoria, slot })
  const ref = useAdMetrics(campanha, slot)

  if (!config || !campanha) return null

  const rotulo = campanha.tipo === 'parceiro' ? 'Publicidade' : 'Zênite Tech'
  const medidas = [config.mobile, config.desktop].filter(Boolean).map(medidaDoFormato).join(' · ')

  return (
    <motion.aside
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      role="complementary"
      aria-label={`Anúncio: ${campanha.nome}`}
      data-anuncio={campanha.id}
      data-posicao={slot}
      data-medidas={medidas}
      className={`w-full ${config.centralizado ? 'mx-auto' : ''} ${className}`}
      style={config.larguraMax ? { maxWidth: `${config.larguraMax}px` } : undefined}
    >
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
        {rotulo}
      </p>

      <AdLink
        campanha={campanha}
        slotId={slot}
        className="block transition-transform duration-300 hover:-translate-y-0.5"
      >
        {/* Mobile e desktop são faces independentes: cada uma usa a arte do seu
            formato e, se ela ainda não existir, cai no criativo-casa. */}
        {config.mobile && (
          <AdFace
            campanha={campanha}
            formatoId={config.mobile}
            prioritario={prioritario}
            className="shadow-[var(--shadow-soft)] lg:hidden"
          />
        )}
        {config.desktop && (
          <AdFace
            campanha={campanha}
            formatoId={config.desktop}
            prioritario={prioritario}
            className={`shadow-[var(--shadow-soft)] ${config.mobile ? 'hidden lg:block' : ''}`}
          />
        )}
      </AdLink>
    </motion.aside>
  )
}
