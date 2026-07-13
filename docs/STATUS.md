# STATUS do projeto

> Documento **vivo**: atualizar quando algo mudar. Última revisão: 2026-07-07.

## Páginas de solução (rota `/solucoes/:slug`)

Todas as **10 soluções** têm página de detalhe completa (dados + `solutionThemes` + ilustração própria):

`conciergia`, `whatsapp-com-ia`, `pabx`, `guardia`, `escolas`, `painel-de-chamada`,
`camaras-frias`, `avant-rh`, `avant-charge`, `predio-inteligente`.

Nova solução no futuro = usar a skill `/pagina-solucao` (cobre os 6 entregáveis).

## Páginas institucionais

Existem e roteadas: Home, Soluções, Segmentos, Quem Somos, Produtos, Fale Conosco, Trabalhe Conosco, 404.
(Refino de UI/UX dessas páginas: acompanhar conforme demanda do cliente.)

## UI/UX

- **GuardIA** (`/solucoes/guardia`): todas as seções revisadas (2026-07-02); é a referência de padrão visual.
- **Home**: adequada ao mesmo padrão visual (grafismos compartilhados em `components/ui/Decor.jsx`).

## Organização / infra (feito em 2026-07-07)

- `src/components/` reorganizado em `layout/ sections/ illustrations/ ui/`.
- `src/assets/` (vazia) removida.
- `.gitignore` ignora pastas de trabalho pesadas (`Área de Tranferência/`, `Screenshots Site Zênite/`, `Referências/`).
- Documentação de contexto criada: `CLAUDE.md` + `docs/`.
- **`README.md` reescrito** para descrever o projeto real (não é mais o boilerplate do Vite).
- **Skills** (canônica em `Skills/` + registro em `.claude/skills/`): `pagina-solucao`, `pagina-institucional`, `ingestao-conteudo`, `verificacao-visual`, `revisao-marca`.
- **Agentes** (`.claude/agents/`): `pesquisador-conteudo`, `qa-visual`, `revisor-marca`.
- **Memórias enxugadas/desduplicadas**: históricos longos viraram stubs que apontam para docs/skills; órfã removida.

## Pendências conhecidas

- **Git não iniciado** no projeto (o `.gitignore` já está pronto para quando for).
- **Assets placeholder** aguardando decisão/entrega do cliente em algumas soluções (fotos de aplicação, vídeos reais) — quando chegam, trocar os `MediaPlaceholder`/`*Label`.
- **Deploy** ainda não definido (sem hospedagem configurada).

## Decisões/planos em aberto

- **Organização de skills, agentes e MDs — CONCLUÍDA** (2026-07-07): Fundação (MDs) ✅ → Skills ✅ → Agentes ✅ → Limpeza das memórias ✅.
