import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Porta fixa para a URL de pré-visualização nunca variar.
  // Pastas auxiliares (referências/prints) fora do watcher: arquivos sendo
  // gravados nelas causavam EBUSY e derrubavam o servidor.
  server: {
    port: 3000,
    strictPort: true,
    host: true,
    watch: { ignored: ['**/Área de Tranferência/**', '**/Screenshots Site Zênite/**', '**/dist/**'] },
  },
  preview: { port: 3000, strictPort: true, host: true },
})
