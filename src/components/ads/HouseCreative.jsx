// CRIATIVO-CASA: o anúncio desenhado em HTML que ocupa o espaço enquanto a arte
// (jpg/gif) daquele formato não foi publicada. Assim nenhum slot fica vazio e o
// blog já monetiza a atenção com as próprias soluções da Zênite.
//
// Respeita a identidade: cores sólidas dos tokens da marca, SEM degradê, sempre
// em contraste oposto (fundo escuro → texto claro e vice-versa).

import { ArrowRight } from 'lucide-react'
import { AD_FORMATS } from '../../data/ads/formats'

// Paletas sólidas permitidas. `roxo` é o acento raro — use em poucas campanhas.
const TONS = {
  navy: {
    caixa: 'bg-brand-700',
    titulo: 'text-white',
    sub: 'text-white/75',
    icone: 'text-accent-400',
    cta: 'bg-white text-brand-700',  },
  petroleo: {
    caixa: 'bg-brand-600',
    titulo: 'text-white',
    sub: 'text-white/75',
    icone: 'text-accent-400',
    cta: 'bg-white text-brand-600',  },
  ciano: {
    caixa: 'bg-accent-400',
    titulo: 'text-brand-800',
    sub: 'text-brand-800/80',
    icone: 'text-brand-700',
    cta: 'bg-brand-700 text-white',  },
  roxo: {
    caixa: 'bg-grape-500',
    titulo: 'text-white',
    sub: 'text-white/75',
    icone: 'text-accent-400',
    cta: 'bg-white text-grape-600',  },
  claro: {
    caixa: 'bg-white border border-hairline',
    titulo: 'text-[var(--color-ink)]',
    sub: 'text-[var(--color-ink-muted)]',
    icone: 'text-brand-600',
    cta: 'bg-brand-700 text-white',  },
}

/**
 * @param {object} campanha  entrada de `adCampaigns`
 * @param {string} formatoId chave de `AD_FORMATS`
 */
export default function HouseCreative({ campanha, formatoId }) {
  const formato = AD_FORMATS[formatoId] ?? AD_FORMATS.retangulo
  const tom = TONS[campanha.tom] ?? TONS.navy
  const Icone = campanha.icone
  const base = `flex h-full w-full overflow-hidden rounded-2xl ${tom.caixa}`

  // --- Faixa baixa (leaderboard 728×90 · banner móvel 320×100): tudo em linha ---
  if (formato.densidade === 'compacta') {
    return (
      <div className={`${base} items-center gap-3 px-3.5 sm:gap-4 sm:px-5`}>
        {Icone && <Icone className={`h-7 w-7 shrink-0 sm:h-8 sm:w-8 ${tom.icone}`} aria-hidden="true" />}
        <div className="min-w-0 flex-1">
          {/* No mobile a faixa tem 100px: duas linhas cabem e a mensagem chega
              inteira. No desktop (90px) a chamada fica em uma linha, com o
              subtítulo abaixo. */}
          <p
            className={`line-clamp-2 text-[13px] font-bold leading-tight sm:line-clamp-none sm:truncate sm:text-[15px] ${tom.titulo}`}
          >
            {campanha.titulo}
          </p>
          <p className={`mt-0.5 hidden truncate text-xs sm:block ${tom.sub}`}>{campanha.subtitulo}</p>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold sm:text-xs ${tom.cta}`}
        >
          <span className="hidden sm:inline">{campanha.cta}</span>
          <span className="sm:hidden">Ver</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    )
  }

  // --- Painel largo (billboard 970×250 · faixa larga): duas colunas ---
  if (formato.orientacao === 'horizontal') {
    return (
      <div className={`${base} items-center justify-between gap-6 px-8 lg:px-12`}>
        <div className="flex min-w-0 items-center gap-5">
          {Icone && <Icone className={`h-12 w-12 shrink-0 ${tom.icone}`} aria-hidden="true" />}
          <div className="min-w-0">
            <p className={`text-xl font-bold leading-snug lg:text-2xl ${tom.titulo}`}>{campanha.titulo}</p>
            <p className={`mt-1.5 text-sm lg:text-[15px] ${tom.sub}`}>{campanha.subtitulo}</p>
          </div>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold ${tom.cta}`}
        >
          {campanha.cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    )
  }

  // --- Bloco (300×250 · 336×280) e cartaz vertical (300×600 · 320×400) ---
  // Conteúdo centralizado na vertical: com copy curta, `justify-between` abria
  // um vazio de centenas de pixels no meio do cartaz e parecia arte quebrada.
  // No bloco de 300×250 a altura útil é de apenas ~210px: ícone menor e texto em
  // duas linhas, senão a última linha do subtítulo é cortada ao meio.
  const amplo = formato.densidade === 'ampla'
  return (
    <div className={`${base} flex-col justify-center p-5 ${amplo ? 'sm:p-6' : ''}`}>
      {Icone && (
        <Icone className={`${amplo ? 'h-10 w-10' : 'h-7 w-7'} ${tom.icone}`} aria-hidden="true" />
      )}
      <p
        className={`mt-4 font-bold leading-snug ${
          amplo ? 'text-[22px]' : 'line-clamp-2 text-[17px]'
        } ${tom.titulo}`}
      >
        {campanha.titulo}
      </p>
      <p className={`mt-2.5 text-[13px] leading-relaxed ${tom.sub} ${amplo ? '' : 'line-clamp-2'}`}>
        {campanha.subtitulo}
      </p>
      <div className={amplo ? 'mt-5' : 'mt-4'}>
        <span
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-semibold ${tom.cta}`}
        >
          {campanha.cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}
