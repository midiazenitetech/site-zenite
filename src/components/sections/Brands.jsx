import { clients } from '../../data/content'

// Faixa de marcas que a Zênite atende — parte do Hero. Marquee automático e
// CONTÍNUO: a lista é repetida 4× e o trilho desliza -50% em loop; assim uma
// "metade" do trilho é sempre mais larga que a tela (nunca aparece vazio) e o
// ponto de emenda é idêntico ao início (sem salto). Não pausa no hover.
export default function Brands({ className = '' }) {
  const loop = [clients, clients, clients, clients].flat()
  return (
    <div className={className}>
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
        Marcas que confiam na Zênite
      </p>
      <div
        className="relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
        }}
      >
        <ul className="marquee-track flex w-max items-center gap-10 sm:gap-16">
          {loop.map((c, i) => (
            <li key={`${c.name}-${i}`} className="shrink-0">
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                aria-hidden={i >= clients.length}
                className="h-16 w-auto max-w-[170px] object-contain opacity-70 grayscale sm:h-24 sm:max-w-[240px]"
                draggable="false"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
