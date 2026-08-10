// Barra única do blog: campo de busca com o botão de FILTRO embutido à direita.
// O painel de categorias abre sob a barra e termina com "Ver todos os artigos".
// Dois modos:
//  - live=true  (arquivo /blog/todos): busca filtra a cada tecla (onQueryChange).
//  - live=false (home /blog): busca dispara no Enter (onSubmit) — a home é uma
//    vitrine editorial; o resultado abre no arquivo completo.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { blogCategories, blogPosts } from '../../data/blog/posts'
import { categoryLabel } from '../../data/blog/utils'
import { paths } from '../../data/links'

const CATEGORY_COUNTS = blogPosts.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1
  return acc
}, {})

export default function BlogToolbar({
  query = '',
  category = '',
  live = false,
  onQueryChange,
  onSubmit,
  onCategory,
}) {
  // No modo não-live o input é controlado localmente até o Enter.
  const [draft, setDraft] = useState(query)
  const [open, setOpen] = useState(false)
  const boxRef = useRef(null)
  useEffect(() => setDraft(query), [query])
  const value = live ? query : draft

  // Fecha o painel ao clicar fora ou apertar Esc.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (!boxRef.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleChange = (v) => {
    if (live) onQueryChange?.(v)
    else setDraft(v)
  }

  const choose = (id) => {
    onCategory?.(id)
    setOpen(false)
  }

  const options = [{ id: '', label: 'Todas as categorias' }, ...blogCategories]

  return (
    <div ref={boxRef} className="relative w-full sm:max-w-xl">
      {/* A "barra" é um flex que parece um input: lupa + campo + limpar + filtro */}
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          if (!live) onSubmit?.(draft)
        }}
        className="flex items-center rounded-xl border border-hairline bg-white py-1.5 pl-4 pr-1.5 shadow-[var(--shadow-soft)] transition-colors focus-within:border-brand-400"
      >
        <Search className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)]" aria-hidden="true" />
        <label className="min-w-0 flex-1">
          <span className="sr-only">Buscar artigos</span>
          <input
            type="search"
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Buscar artigos…"
            className="w-full bg-transparent px-2.5 py-1.5 text-sm text-[var(--color-ink)] outline-none placeholder:text-[var(--color-ink-muted)] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:appearance-none"
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => handleChange('')}
            aria-label="Limpar busca"
            className="mr-1 shrink-0 rounded-full p-1 text-[var(--color-ink-muted)] transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <span className="mx-1.5 h-6 w-px shrink-0 bg-hairline" aria-hidden="true" />
        {/* Botão de filtragem DENTRO da barra */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="listbox"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            category
              ? 'bg-brand-700 text-white hover:bg-brand-800'
              : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="max-w-[6.5rem] truncate sm:max-w-[10rem]">
            {category ? categoryLabel(category) : 'Filtrar'}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </form>

      {/* Painel de categorias + "Ver todos" no FINAL (fixo no rodapé do painel,
          sempre visível; só a lista de categorias rola) */}
      {open && (
        <div className="glass-menu absolute inset-x-0 top-full z-30 mt-2 rounded-2xl p-2">
          <div
            role="listbox"
            aria-label="Filtrar por categoria"
            className="max-h-72 overflow-y-auto"
          >
          {options.map((c) => {
            const selected = category === c.id
            return (
              <button
                key={c.id || 'todas'}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => choose(c.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                  selected
                    ? 'bg-brand-50 font-bold text-brand-700'
                    : 'font-medium text-[var(--color-ink-soft)] hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                <span className="truncate">{c.label}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                  {c.id ? CATEGORY_COUNTS[c.id] : blogPosts.length}
                  {selected && <Check className="h-4 w-4 text-brand-600" />}
                </span>
              </button>
            )
          })}
          </div>
          <div className="my-1.5 h-px bg-hairline" aria-hidden="true" />
          <Link
            to={paths.blogTodos}
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100"
          >
            Ver todos os artigos
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      )}
    </div>
  )
}
