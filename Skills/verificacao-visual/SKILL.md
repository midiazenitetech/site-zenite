---
name: verificacao-visual
description: Verificar visualmente o site da Zênite de forma autônoma e headless (screenshots via Playwright dirigindo o Edge). Usar SEMPRE que precisar conferir uma alteração de UI no navegador, "ver como ficou", validar responsividade (desktop/mobile), checar contraste em seções escuras, ou capturar telas de localhost:3000 — sem NUNCA abrir o navegador do usuário.
---

# Verificação visual headless (Zênite)

Toda conferência visual é **autônoma e headless** — nunca abrir o navegador do
usuário (regra inegociável do projeto). Ferramenta: **`playwright-core` dirigindo
o Edge instalado** (`channel: 'msedge'`, `headless: true`). Referência resumida:
`docs/verificacao-visual.md`. Esta skill é o **procedimento executável**.

## Quando usar

- Depois de criar/editar qualquer seção, página ou componente visual.
- Para validar responsividade (desktop + mobile), contraste em seções escuras,
  estados de hover/foco, e ausência de erros de runtime.
- Antes de dar uma tarefa de UI por concluída (é o portão de qualidade).

Se a mudança **não tem superfície visual** (só dados/lógica sem render), uma
checagem de compilação (passo 2) já basta.

## Passo 0 — Garantir o ambiente

1. **Servidor de dev** em `http://localhost:3000` (porta fixa em `vite.config.js`):

   ```bash
   # na raiz do projeto, em background
   npm run dev
   ```

   Confirmar que subiu: `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000`
   deve dar `200`.

2. **`playwright-core`** disponível para o Node. Se `require('playwright-core')`
   não resolver, instalar **no scratchpad** (nunca poluir o projeto):

   ```bash
   cd "<scratchpad>" && npm init -y >/dev/null 2>&1 && npm i playwright-core
   ```

   Usa o Edge do sistema (`channel: 'msedge'`) — **não** baixa navegador.
   Se rodar o script de outra pasta, aponte `NODE_PATH` para esse `node_modules`.

3. **Perfil isolado — NÃO matar o Edge do usuário.** `channel: 'msedge'` sobe uma
   instância com **perfil temporário próprio**, que não conflita com um Edge que o
   usuário tenha aberto. Portanto **não** rode `taskkill //IM msedge.exe` por padrão
   (isso fecharia as janelas dele — viola a regra de não mexer no navegador do
   usuário). Só se um `launch` falhar por lock/perfil em uso: usar `--user-data-dir`
   num dir do scratchpad, ou encerrar apenas os processos órfãos de automação.

## Passo 1 — Script de screenshot (esqueleto)

Salvar no **scratchpad** (nunca no projeto). Capturar sempre com `pageerror`
ligado para pegar erro de runtime:

```js
const { chromium } = require('playwright-core')
const OUT = __dirname

async function main() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true })
  const errors = []

  // Desktop 1440 (hero + fullPage)
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  d.on('pageerror', (e) => errors.push('desktop: ' + e.message))
  d.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
  await d.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
  await d.waitForTimeout(1800)
  await d.screenshot({ path: `${OUT}/desktop.png`, fullPage: true })
  await d.close()

  // Mobile 390 (viewport mobile; em página de solução, mostra a ilustração própria)
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  m.on('pageerror', (e) => errors.push('mobile: ' + e.message))
  await m.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
  await m.waitForTimeout(1800)
  await m.screenshot({ path: `${OUT}/mobile.png` })
  await m.close()

  await browser.close()
  console.log(errors.length ? 'ERROS: ' + errors.join(' | ') : 'ok, sem erros de página')
}
main().catch((e) => { console.error(e); process.exit(1) })
```

Rodar e depois **ler os PNGs** com a ferramenta Read (ela enxerga imagem) e avaliar.

## Passo 2 — Checagem rápida de compilação (sem screenshot)

Para só confirmar que um módulo compila (imports resolvidos), fazer um `GET` no
módulo transformado pelo Vite:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/src/pages/HomePage.jsx
```

`200` sem `Pre-transform error` = imports OK. Rápido para iterar.

## Viewports padrão

- **Desktop 1440px** — hero com elementos flutuantes visíveis + `fullPage`.
- **Mobile 390px** — hero mostrando a ilustração própria animada.
- **Mínimo ~500px** — o Edge headless tem largura mínima em alguns cenários: se
  a captura mobile a 390px sair "cortada", **validar a 500px antes** de suspeitar
  do site (não é bug).

## Armadilhas conhecidas (não confundir com bug)

- **`whileInView` no `fullPage`**: seções ainda não reveladas saem **em branco** na
  captura de página inteira — é o gating de animação, não erro. Contornos:
  - capturar por viewport, rolando até cada seção
    (`el.scrollIntoViewIfNeeded()` + `waitForTimeout(~900)`), **ou**
  - neutralizar temporariamente as variantes em `src/lib/motion.js`
    (`reveal`/`stagger`) e **reverter depois**.
- **`msedge` preso**: matar os processos antes; se persistir, usar
  `--user-data-dir` isolado (dir temporário no scratchpad).
- **Animações de entrada**: dar `waitForTimeout(~1800ms)` após `networkidle`
  para o estado final aparecer (senão a captura pega o meio da animação).
- **Emenda de seções**: para conferir a transição entre duas seções, rolar até
  o ponto (`window.scrollTo(0, Y)`) e capturar o viewport, em vez de fullPage.

## Checklist de aprovação

- Responsivo: desktop **e** mobile conferidos; nada cortado/sobreposto.
- **Contraste correto em seções escuras** (fundo navy/petróleo → texto claro; ver
  `docs/design-system.md`). No Tailwind v4, CSS de `@layer base` (`h1–h4 { color: ink }`)
  pode vencer utilitárias — desconfiar de título escuro em fundo escuro.
- Identidade: sem degradê, tokens da marca, roxo só em CTA de alta ênfase.
- Interações: hover e `focus-visible` funcionando nos cards/CTAs.
- **Sem erros no console** (`pageerror` vazio).
- (Páginas de solução) flutuantes/tiles/cards do hero condizem com a solução;
  ilustração própria anima no mobile; FAQ abre; métricas corretas.

## Entrega

Resumo do que foi conferido + as URLs de pré-visualização:
`http://localhost:3000` e, se a rede estiver liberada, `http://192.168.254.81:3000`
(mobile na mesma rede Wi-Fi).
