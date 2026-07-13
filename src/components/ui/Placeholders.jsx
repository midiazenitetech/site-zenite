import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, ImagePlus, Film, X } from 'lucide-react'

// Vídeo placeholder de exemplo (troca depois pelo link real).
const SAMPLE_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

// Placeholder de IMAGEM — comunica claramente qual asset precisa entrar aqui.
export function MediaPlaceholder({ label, className = '', icon: Icon = ImagePlus, tag = 'Imagem' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-6 text-center ${className}`}
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-500 shadow-[var(--shadow-soft)]">
        <Icon className="h-6 w-6" />
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-500">
        {tag} · placeholder
      </span>
      <p className="max-w-[18rem] text-sm font-medium text-[var(--color-ink-soft)]">{label}</p>
    </div>
  )
}

// Placeholder de VÍDEO — thumbnail + botão de play; abre um modal com vídeo de exemplo.
export function VideoPlaceholder({ poster, label = 'Vídeo demonstrativo', src = SAMPLE_VIDEO, className = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative block w-full overflow-hidden rounded-[1.5rem] border border-hairline shadow-[var(--shadow-card)] ${className}`}
      >
        {poster ? (
          <img src={poster} alt={label} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand-100">
            <Film className="h-10 w-10 text-brand-400" />
          </div>
        )}
        <span className="absolute inset-0 bg-brand-900/35 transition-colors group-hover:bg-brand-900/45" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-brand-900/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {label} · placeholder
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              aria-label="Fechar vídeo"
              className="absolute right-5 top-5 text-white/80 transition-colors hover:text-white"
              onClick={() => setOpen(false)}
            >
              <X className="h-7 w-7" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video src={src} controls autoPlay className="aspect-video w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
