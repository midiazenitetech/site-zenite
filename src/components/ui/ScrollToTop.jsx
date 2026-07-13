import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Ao recarregar, o navegador restauraria a posição anterior de scroll;
// desativamos isso para a página sempre abrir no topo.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

// Ao trocar de rota, rola para o topo (a não ser que haja âncora #hash na URL).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
