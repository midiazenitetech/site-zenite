import { createContext, useContext, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

// Contexto que distribui a posição (suavizada) do mouse na viewport para os
// elementos flutuantes. Cada <Floaty> se desloca conforme sua "profundidade".
const ParallaxCtx = createContext(null)

export function MouseParallax({ children, className = '' }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.5 })
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.5 })

  useEffect(() => {
    if (reduce) return
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5) // -0.5 .. 0.5
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduce, mx, my])

  return (
    <ParallaxCtx.Provider value={{ sx, sy, reduce }}>
      <div className={className}>{children}</div>
    </ParallaxCtx.Provider>
  )
}

// Elemento decorativo flutuante: parallax pelo mouse (depth) + leve flutuação
// contínua (amplitude). Sempre pointer-events-none e decorativo (aria-hidden).
export function Floaty({ depth = 24, amplitude = 0, duration = 6, delay = 0, className = '', style, children }) {
  const ctx = useContext(ParallaxCtx)
  const fallback = useMotionValue(0)
  const baseX = ctx?.sx ?? fallback
  const baseY = ctx?.sy ?? fallback
  const x = useTransform(baseX, (v) => v * depth)
  const y = useTransform(baseY, (v) => v * depth)
  const reduce = ctx?.reduce

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, ...style }}
      className={`pointer-events-none absolute ${className}`}
    >
      {amplitude && !reduce ? (
        <motion.div
          animate={{ y: [0, -amplitude, 0] }}
          transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  )
}
