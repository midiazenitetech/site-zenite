// Variantes de animação compartilhadas (Framer Motion)
// O respeito a prefers-reduced-motion é feito globalmente no index.css
// e via MotionConfig reducedMotion="user" em App.jsx.

const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } },
}

export const stagger = (staggerChildren = 0.1, delayChildren = 0.05) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
})

// Props padrão para revelar uma seção ao entrar na viewport.
// Usamos `margin` (independente da ALTURA da seção) em vez de `amount` — assim a
// animação dispara assim que o topo da seção entra na tela, sem depender de rolar
// uma fração da seção (o que atrasava muito em seções altas no mobile).
export const reveal = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '0px 0px -12% 0px' },
}
