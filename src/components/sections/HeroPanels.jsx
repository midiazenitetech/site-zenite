import { motion, useReducedMotion } from 'framer-motion'
import HeroDashboard from './HeroDashboard'
import WhatsAppPanel from './WhatsAppPanel'

// Composição dos painéis flutuantes do Hero (posicionados dinamicamente, com
// profundidades diferentes). Por ora dois: o painel-produto navy "ao vivo"
// (ao fundo) e o painel 9:16 do WhatsApp (à frente). Um 3º virá depois.
// Só aparece no desktop (o Hero oculta este bloco no mobile).
export default function HeroPanels() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto h-[560px] w-full max-w-[540px]">
      {/* Painel navy "ao vivo" — ao fundo, topo-direita */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-0 top-0 w-[416px]"
      >
        <HeroDashboard />
      </motion.div>

      {/* Painel WhatsApp 9:16 — à frente, sobrepondo só o canto inferior-esquerdo
          do navy (float próprio interno) */}
      <div className="absolute bottom-0 -left-6 z-20 w-[184px] -rotate-[5deg]">
        <WhatsAppPanel />
      </div>
    </div>
  )
}
