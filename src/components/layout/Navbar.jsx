import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, ChevronDown, ChevronRight, ArrowRight } from 'lucide-react'
import { segments, solutionsTree } from '../../data/content'
import { solutionLink } from '../../data/solutionDetails'
import { hasSegmentDetail, segmentDetailPath } from '../../data/segmentDetails'
import { paths, routes } from '../../data/links'
import Logo from '../ui/Logo'

const empresaItems = [
  { label: 'Sobre', to: paths.quemSomos },
  { label: 'Produtos', to: paths.produtos },
  { label: 'Trabalhe Conosco', to: paths.trabalheConosco },
]

// Hierarquia das soluções: plataformas (com sub-soluções inclusas) e independentes.
const platforms = solutionsTree.filter((g) => g.children.length > 0)
const standalone = solutionsTree.filter((g) => g.children.length === 0)
const platformEyebrows = { conciergia: 'Plataforma de atendimento', guardia: 'Plataforma de segurança' }

/* ---------- Desktop: menu com dropdown no hover/foco ---------- */
function Dropdown({ label, children, width = 'w-64', align = 'left', forceOpen = false }) {
  const openState = forceOpen
    ? 'visible opacity-100'
    : 'invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100'
  // Painéis largos são centralizados sob o botão para não vazarem da tela.
  const alignClass = align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0'
  return (
    <div className="group relative">
      <button
        type="button"
        className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-ink-soft)] transition-colors group-hover:bg-brand-50 group-hover:text-brand-700"
        aria-haspopup="true"
      >
        {label}
        <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
      </button>
      {/* pt-3 cria a "ponte" para o mouse não sair do grupo */}
      <div
        className={`absolute top-full z-50 pt-3 transition-all duration-200 ${alignClass} ${openState} ${width}`}
      >
        <div className="glass-menu rounded-2xl p-3 shadow-[var(--shadow-card)]">{children}</div>
      </div>
    </div>
  )
}

function PanelFooterLink({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="mt-2 flex items-center justify-between rounded-xl bg-brand-50 px-4 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  )
}

// ============================================================
// Blocos de soluções — os MESMOS no dropdown (desktop) e no acordeão
// (mobile), para manter uma só linguagem visual: seções separadas por
// divisórias em linha (vertical no desktop, horizontal no mobile),
// página principal com tile preenchido + fundo tonalizado e sub-página
// com ícone solto, ambas com seta à direita indicando clique.
// ============================================================
const panelEyebrow = 'px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-ink-muted)]'

function ParentSolutionLink({ s, onClick }) {
  const Icon = s.icon
  return (
    <Link
      to={solutionLink(s)}
      onClick={onClick}
      className="group/link flex items-center gap-3 rounded-xl bg-brand-50/70 px-3 py-2.5 transition-colors hover:bg-brand-100"
    >
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-[var(--color-ink)]">{s.name}</span>
        <span className="block text-xs leading-snug text-[var(--color-ink-muted)]">{s.title}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-brand-500 transition-transform group-hover/link:translate-x-0.5 group-hover/link:text-brand-700" />
    </Link>
  )
}

function ChildSolutionLink({ s, onClick }) {
  const Icon = s.icon
  return (
    <Link
      to={solutionLink(s)}
      onClick={onClick}
      className="group/link flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-brand-50"
    >
      {/* Mesma largura do tile do pai, mas sem preenchimento nem contorno:
          os ícones ficam na mesma coluna sem precisar de recuo à esquerda. */}
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-brand-600">
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1 text-[13px] font-semibold text-[var(--color-ink-soft)]">{s.name}</span>
      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-500 transition-transform group-hover/link:translate-x-0.5 group-hover/link:text-brand-700" />
    </Link>
  )
}

// Seção de um grupo de soluções: sem caixa — a separação entre grupos é
// feita por divisórias em linha no contêiner (divide-x/divide-y), então
// aqui só entram os respiros junto às divisórias.
function MenuSection({ eyebrow, children }) {
  return (
    <div className="py-2.5 first:pt-0 last:pb-0 lg:px-2.5 lg:py-0 lg:first:pl-0 lg:last:pr-0">
      <p className={panelEyebrow}>{eyebrow}</p>
      {children}
    </div>
  )
}

function SolutionsBlocks({ onClick }) {
  return (
    <>
      {platforms.map(({ solution, children }) => (
        <MenuSection key={solution.id} eyebrow={platformEyebrows[solution.id]}>
          <ParentSolutionLink s={solution} onClick={onClick} />
          {children.map((c) => (
            <ChildSolutionLink key={c.id} s={c} onClick={onClick} />
          ))}
        </MenuSection>
      ))}
      <MenuSection eyebrow="Soluções independentes">
        {standalone.map(({ solution }) => (
          <ParentSolutionLink key={solution.id} s={solution} onClick={onClick} />
        ))}
      </MenuSection>
    </>
  )
}

function SegmentRow({ seg, onClick }) {
  const Icon = seg.icon
  // Segmentos com página própria vão direto para ela; os demais, para a âncora no índice.
  const to = hasSegmentDetail(seg.id) ? segmentDetailPath(seg.id) : `${paths.segmentos}#${seg.id}`
  return (
    <Link
      to={to}
      onClick={onClick}
      className="group/link flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-50"
    >
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white">
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1 text-sm font-semibold text-[var(--color-ink)]">{seg.label}</span>
      <ChevronRight className="h-4 w-4 shrink-0 text-brand-500 transition-transform group-hover/link:translate-x-0.5 group-hover/link:text-brand-700" />
    </Link>
  )
}

function EmpresaLinks({ onClick, itemClass }) {
  return (
    <>
      {empresaItems.map((item) => (
        <Link key={item.label} to={item.to} onClick={onClick} className={itemClass}>
          {item.label}
          <ChevronRight className="h-4 w-4 shrink-0 text-brand-500" />
        </Link>
      ))}
      <a href={routes.blog} target="_blank" rel="noopener noreferrer" onClick={onClick} className={itemClass}>
        Blog
        <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-500" />
      </a>
    </>
  )
}

// py-3 garante ~44px de altura — área de toque confortável no mobile.
const empresaItemClass =
  'flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:bg-brand-50 hover:text-brand-700'

/* ---------- Painéis do desktop ---------- */
function SolutionsPanel() {
  return (
    <>
      {/* Três colunas separadas por divisórias verticais em linha. */}
      <div className="grid grid-cols-3 divide-x divide-hairline">
        <SolutionsBlocks />
      </div>
      <PanelFooterLink to={paths.solucoes}>Ver todas as soluções</PanelFooterLink>
    </>
  )
}

function SegmentsPanel() {
  return (
    <>
      <div className="flex flex-col">
        {segments.map((seg) => (
          <SegmentRow key={seg.id} seg={seg} />
        ))}
      </div>
      <PanelFooterLink to={paths.segmentos}>Ver todos os segmentos</PanelFooterLink>
    </>
  )
}

function EmpresaPanel() {
  return (
    <div className="flex flex-col">
      <EmpresaLinks itemClass={empresaItemClass} />
    </div>
  )
}

/* ---------- Mobile: acordeões nativos ---------- */
function MobileGroup({ label, children }) {
  return (
    <details className="group border-b border-hairline last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3.5 text-[15px] font-semibold text-[var(--color-ink)]">
        {label}
        <ChevronDown className="h-4 w-4 text-[var(--color-ink-muted)] transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="px-2 pb-3">{children}</div>
    </details>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled ? 'glass shadow-[var(--shadow-soft)]' : 'border border-transparent bg-white/70 backdrop-blur-md'
        }`}
      >
        <Link to={paths.home} className="flex items-center gap-2" aria-label="Zênite Tech — início">
          <Logo className="h-8 w-auto" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <Dropdown label="Soluções" width="w-[56rem]" align="center">
            <SolutionsPanel />
          </Dropdown>
          <Dropdown label="Segmentos" width="w-72">
            <SegmentsPanel />
          </Dropdown>
          <Dropdown label="Empresa" width="w-56">
            <EmpresaPanel />
          </Dropdown>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to={paths.faleConosco}
            className="group inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-all hover:bg-brand-800 hover:shadow-[var(--shadow-glow)]"
          >
            Fale Conosco
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-ink)] transition-colors hover:bg-brand-50 lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-menu mx-auto mt-2 max-h-[75vh] max-w-6xl overflow-y-auto rounded-2xl p-2 lg:hidden"
          >
            <MobileGroup label="Soluções">
              {/* Grupos empilhados, separados por divisórias horizontais. */}
              <div className="flex flex-col divide-y divide-hairline">
                <SolutionsBlocks onClick={close} />
              </div>
              <PanelFooterLink to={paths.solucoes} onClick={close}>
                Ver todas as soluções
              </PanelFooterLink>
            </MobileGroup>

            <MobileGroup label="Segmentos">
              <div className="flex flex-col">
                {segments.map((seg) => (
                  <SegmentRow key={seg.id} seg={seg} onClick={close} />
                ))}
              </div>
              <PanelFooterLink to={paths.segmentos} onClick={close}>
                Ver todos os segmentos
              </PanelFooterLink>
            </MobileGroup>

            <MobileGroup label="Empresa">
              <div className="flex flex-col">
                <EmpresaLinks onClick={close} itemClass={empresaItemClass} />
              </div>
            </MobileGroup>

            <div className="mt-2 px-2 pb-1">
              <Link
                to={paths.faleConosco}
                onClick={close}
                className="block rounded-xl bg-brand-700 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Fale Conosco
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
