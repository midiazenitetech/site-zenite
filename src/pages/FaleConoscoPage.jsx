import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle, CheckCircle2, Send, ArrowUpRight } from 'lucide-react'
import { contato, social } from '../data/links'
import { fadeUp, stagger, reveal } from '../lib/motion'
import PageHeader from '../components/layout/PageHeader'

const WHATS_BASE = 'https://wa.me/558330442750?text='

const contactCards = [
  { icon: Phone, label: 'Telefone', value: contato.telefone, href: contato.telefoneHref },
  { icon: Mail, label: 'E-mail', value: contato.email, href: contato.emailHref },
  { icon: MessageCircle, label: 'WhatsApp', value: '(83) 3044-2750', href: contato.whatsapp },
]

const socialLinks = [
  { label: 'Instagram', href: social.instagram },
  { label: 'Facebook', href: social.facebook },
  { label: 'YouTube', href: social.youtube },
]

const empty = { nome: '', empresa: '', email: '', telefone: '', mensagem: '' }

export default function FaleConoscoPage() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  const validate = () => {
    const next = {}
    if (!form.nome.trim()) next.nome = 'Informe seu nome.'
    if (!form.email.trim() && !form.telefone.trim())
      next.email = 'Informe um e-mail ou telefone para contato.'
    else if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'E-mail inválido.'
    if (!form.mensagem.trim()) next.mensagem = 'Escreva sua mensagem.'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const lines = [
      'Olá! Vim pelo site da Zênite.',
      `Nome: ${form.nome}`,
      form.empresa && `Empresa: ${form.empresa}`,
      form.email && `E-mail: ${form.email}`,
      form.telefone && `Telefone: ${form.telefone}`,
      '',
      form.mensagem,
    ].filter(Boolean)

    window.open(WHATS_BASE + encodeURIComponent(lines.join('\n')), '_blank', 'noopener')
    setSent(true)
    setForm(empty)
  }

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[var(--color-ink)] outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 ${
      errors[field] ? 'border-red-400' : 'border-hairline'
    }`

  return (
    <>
      <PageHeader
        eyebrow="Fale conosco"
        title="Vamos conversar sobre o seu projeto"
        description="Preencha o formulário ou fale direto pelos nossos canais. Um especialista da Zênite retorna o mais rápido possível — sem compromisso."
      />

      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <motion.div
          {...reveal}
          variants={stagger(0.1)}
          className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr]"
        >
          {/* Formulário */}
          <motion.div variants={fadeUp} className="rounded-3xl border border-hairline bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h2 className="mt-5 text-2xl font-bold text-[var(--color-ink)]">Mensagem preparada!</h2>
                <p className="mt-2 max-w-sm text-[15px] text-[var(--color-ink-muted)]">
                  Abrimos o WhatsApp com a sua mensagem. É só enviar que a gente responde rapidinho.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-xl border border-hairline px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-brand-50"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="nome" className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]">
                      Nome *
                    </label>
                    <input id="nome" type="text" value={form.nome} onChange={update('nome')} className={fieldClass('nome')} placeholder="Seu nome" />
                    {errors.nome && <p className="mt-1 text-xs text-red-500">{errors.nome}</p>}
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="empresa" className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]">
                      Empresa
                    </label>
                    <input id="empresa" type="text" value={form.empresa} onChange={update('empresa')} className={fieldClass('empresa')} placeholder="Nome da empresa" />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]">
                      E-mail
                    </label>
                    <input id="email" type="email" value={form.email} onChange={update('email')} className={fieldClass('email')} placeholder="voce@empresa.com" />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="telefone" className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]">
                      Telefone
                    </label>
                    <input id="telefone" type="tel" value={form.telefone} onChange={update('telefone')} className={fieldClass('telefone')} placeholder="(00) 00000-0000" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="mensagem" className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]">
                      Mensagem *
                    </label>
                    <textarea id="mensagem" rows={5} value={form.mensagem} onChange={update('mensagem')} className={`${fieldClass('mensagem')} resize-none`} placeholder="Conte pra gente o que você precisa..." />
                    {errors.mensagem && <p className="mt-1 text-xs text-red-500">{errors.mensagem}</p>}
                  </div>
                </div>
                <button
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grape-500 hover:bg-grape-600 px-7 py-3.5 text-base font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  Enviar mensagem
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
                  Ao enviar, abrimos o WhatsApp com a sua mensagem pronta. * Campos obrigatórios.
                </p>
              </form>
            )}
          </motion.div>

          {/* Canais de contato */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            {contactCards.map((c) => {
              const Icon = c.icon
              const external = c.href.startsWith('http')
              return (
                <a
                  key={c.label}
                  href={c.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-hairline bg-white p-5 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">{c.label}</span>
                    <span className="block font-semibold text-[var(--color-ink)] group-hover:text-brand-700">{c.value}</span>
                  </span>
                </a>
              )
            })}

            <div className="rounded-2xl border border-hairline bg-surface-soft p-5">
              <p className="text-sm font-semibold text-[var(--color-ink)]">Redes sociais</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-white px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-600 hover:text-white"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
