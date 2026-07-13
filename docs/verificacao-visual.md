# Verificação visual (screenshot headless)

Toda verificação visual é **autônoma e headless** — nunca abrir o navegador do usuário. Ferramenta:
**Playwright/puppeteer-core dirigindo o Edge** (`channel: 'msedge'`, headless). Scripts vão para o scratchpad.

## Fluxo básico

1. Garantir o servidor em `http://localhost:3000` (`npm run dev` em background; porta fixa).
2. Rodar um script no scratchpad que abre a URL, ajusta o viewport e captura.
3. Ler os PNGs gerados (ferramenta Read enxerga imagem) e avaliar.
4. Capturar erros de runtime com `page.on('pageerror', ...)`.

## Viewports padrão

- **Desktop 1440px** — hero com os elementos flutuantes visíveis + `fullPage`.
- **Mobile 390px** — hero mostrando a ilustração própria animada.
- **Mínimo ~500px** — o Edge headless tem largura mínima em alguns cenários: se uma captura mobile a 390px sair "cortada", validar a 500px **antes** de suspeitar do site (não é bug).

## Armadilhas conhecidas (não confundir com bug)

- **`whileInView` no `fullPage`**: seções ainda não reveladas saem **em branco** na captura de página inteira — é o gating de animação, não erro. Contornos:
  - capturar por viewport, rolando até cada seção (`scrollIntoViewIfNeeded` + ~900ms), **ou**
  - neutralizar temporariamente as variantes em `src/lib/motion.js` (`reveal`/stagger) e **reverter depois**.
- **`msedge` preso**: processos do Edge travados seguram o profile e fazem a captura falhar. Matar os `msedge` antes e usar `--user-data-dir` isolado.
- **Verificar sem screenshot** (checagem rápida de que compila): `GET` no módulo transformado via Vite, ex. `http://localhost:3000/src/pages/SolucaoDetalhePage.jsx` → 200 e sem `Pre-transform error` significa imports resolvidos.

## Checklist de aprovação (páginas de solução)

- Flutuantes/tiles/cards do hero **condizem com a solução** (não podem ser os da GuardIA).
- Ilustração própria aparece e anima no mobile.
- Métricas do hero corretas; placeholders com rótulos descritivos.
- FAQ abre; **sem erros no console**.
- Contraste correto nas seções escuras (ver `docs/design-system.md`).

## Entrega

Ao final, entregar resumo + URLs: `http://localhost:3000` e, se a rede estiver liberada,
`http://192.168.254.81:3000` (mobile na mesma rede Wi-Fi).
