import { Link } from 'react-router-dom'
import { Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import { solutions, segments, contact } from '../../data/content'
import { hasSegmentDetail, segmentDetailPath } from '../../data/segmentDetails'
import { paths, routes, social } from '../../data/links'
import Logo from '../ui/Logo'

const empresaLinks = [
  { label: 'Quem Somos', to: paths.quemSomos },
  { label: 'Produtos', to: paths.produtos },
  { label: 'Trabalhe Conosco', to: paths.trabalheConosco },
  { label: 'Fale Conosco', to: paths.faleConosco },
]

const socialLinks = [
  { label: 'Instagram', href: social.instagram },
  { label: 'Facebook', href: social.facebook },
  { label: 'YouTube', href: social.youtube },
]

const legalLinks = [
  { label: 'Política de Privacidade', href: routes.politicaPrivacidade },
  { label: 'Termos de Uso', href: routes.politicaPrivacidade },
  { label: 'LGPD', href: routes.politicaPrivacidade },
]

function ColHeading({ children }) {
  return (
    <h3 className="text-sm font-bold uppercase tracking-wider text-white">{children}</h3>
  )
}

export default function Footer() {
  return (
    <footer className="bg-brand-900 px-4 pb-10 pt-16 text-slate-300 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Marca + contato */}
          <div>
            <Logo className="h-9 w-auto" light />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-slate-400">
              Há mais de 34 anos entregando soluções de tecnologia que protegem, conectam e
              simplificam o dia a dia das organizações.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a href={contact.phoneHref} className="flex items-center gap-2 text-slate-300 hover:text-white">
                <Phone className="h-4 w-4 text-accent-400" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-slate-300 hover:text-white">
                <Mail className="h-4 w-4 text-accent-400" />
                {contact.email}
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-accent-400" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Soluções */}
          <div>
            <ColHeading>Soluções</ColHeading>
            <ul className="mt-4 space-y-2.5 text-sm">
              {solutions.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={paths.solucoes} className="text-slate-400 transition-colors hover:text-accent-400">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={paths.solucoes} className="font-semibold text-white transition-colors hover:text-accent-400">
                  Ver todas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Segmentos */}
          <div>
            <ColHeading>Segmentos</ColHeading>
            <ul className="mt-4 space-y-2.5 text-sm">
              {segments.map((seg) => (
                <li key={seg.id}>
                  <Link
                    to={hasSegmentDetail(seg.id) ? segmentDetailPath(seg.id) : `${paths.segmentos}#${seg.id}`}
                    className="text-slate-400 transition-colors hover:text-accent-400"
                  >
                    {seg.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <ColHeading>Empresa</ColHeading>
            <ul className="mt-4 space-y-2.5 text-sm">
              {empresaLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-slate-400 transition-colors hover:text-accent-400">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={routes.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-accent-400"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Redes sociais */}
        <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-8">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              {s.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>

        {/* Base */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Zênite Tech. Todos os direitos reservados.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
