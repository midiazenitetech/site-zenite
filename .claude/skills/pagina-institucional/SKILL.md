---
name: pagina-institucional
description: Criar ou editar uma página institucional da Zênite (Quem Somos, Produtos, Segmentos, Soluções, Fale Conosco, Trabalhe Conosco, 404) seguindo o padrão do projeto — PageHeader + seções alternadas, data-driven, tokens da marca e motion compartilhado. NÃO usar para páginas de detalhe de solução (rota /solucoes/:slug) — para essas, usar a skill /pagina-solucao.
---

# Criar/editar página institucional (Zênite)

As instruções completas e definitivas desta skill ficam versionadas junto ao
projeto, em:

**`Skills/pagina-institucional/SKILL.md`** (na raiz do projeto)

Leia esse arquivo com a ferramenta Read AGORA e siga o procedimento — em especial
a anatomia padrão (`PageHeader` + seções alternadas claro/escuro, data-driven),
as convenções (tokens, motion compartilhado, CTA roxo + WhatsApp, imports por
subpasta) e o caso do formulário que abre o WhatsApp (site estático, sem backend).
Lembrete: detalhe de solução (`/solucoes/:slug`) NÃO é institucional → use
`/pagina-solucao`. Este arquivo em `.claude/skills/` é apenas o registro que torna a
skill invocável; atualizações de processo vão no arquivo da pasta `Skills/`.
