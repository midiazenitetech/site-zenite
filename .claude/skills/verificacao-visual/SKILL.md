---
name: verificacao-visual
description: Verificar visualmente o site da Zênite de forma autônoma e headless (screenshots via Playwright dirigindo o Edge). Usar SEMPRE que precisar conferir uma alteração de UI no navegador, "ver como ficou", validar responsividade (desktop/mobile), checar contraste em seções escuras, ou capturar telas de localhost:3000 — sem NUNCA abrir o navegador do usuário.
---

# Verificação visual headless (Zênite)

As instruções completas e definitivas desta skill ficam versionadas junto ao
projeto, em:

**`Skills/verificacao-visual/SKILL.md`** (na raiz do projeto)

Leia esse arquivo com a ferramenta Read AGORA e siga o procedimento — em especial
o ambiente (`playwright-core` + Edge `channel:'msedge'` headless, matar `msedge`
órfão), os viewports padrão (desktop 1440 / mobile 390 / mínimo ~500), as
armadilhas (`whileInView` em branco no `fullPage`) e o checklist de aprovação.
Este arquivo em `.claude/skills/` é apenas o registro que torna a skill invocável;
qualquer atualização de processo deve ser feita no arquivo da pasta `Skills/`.
