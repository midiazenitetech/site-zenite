import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

// Só a home entra no pacote inicial. As demais rotas carregam sob demanda —
// quem chega pela home não precisa baixar o índice dos 149 posts do blog nem o
// conteúdo das 10 páginas de solução para ver a primeira tela.
const SolucoesPage = lazy(() => import('./pages/SolucoesPage'))
const SolucaoDetalhePage = lazy(() => import('./pages/SolucaoDetalhePage'))
const SegmentosPage = lazy(() => import('./pages/SegmentosPage'))
const SegmentoDetalhePage = lazy(() => import('./pages/SegmentoDetalhePage'))
const QuemSomosPage = lazy(() => import('./pages/QuemSomosPage'))
const ProdutosPage = lazy(() => import('./pages/ProdutosPage'))
const FaleConoscoPage = lazy(() => import('./pages/FaleConoscoPage'))
const TrabalheConoscoPage = lazy(() => import('./pages/TrabalheConoscoPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogArquivoPage = lazy(() => import('./pages/BlogArquivoPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))

// Espaço reservado enquanto o pedaço da rota chega. A altura de tela cheia
// impede o rodapé de subir e piscar; a barra no topo dá sinal de vida em
// conexões lentas, onde a área ficaria branca por alguns instantes.
function CarregandoRota() {
  return (
    <div className="min-h-screen" aria-busy="true" aria-label="Carregando página">
      <div className="fixed inset-x-0 top-0 z-40 h-1 overflow-hidden bg-brand-50">
        <div className="h-full w-1/3 animate-[carregando-rota_1.1s_ease-in-out_infinite] bg-accent-400" />
      </div>
    </div>
  )
}

// Evita repetir o <Suspense> em cada rota.
const sob = (Componente) => (
  <Suspense fallback={<CarregandoRota />}>
    <Componente />
  </Suspense>
)

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="solucoes" element={sob(SolucoesPage)} />
        <Route path="solucoes/:slug" element={sob(SolucaoDetalhePage)} />
        <Route path="segmentos" element={sob(SegmentosPage)} />
        <Route path="segmentos/:slug" element={sob(SegmentoDetalhePage)} />
        <Route path="quem-somos" element={sob(QuemSomosPage)} />
        <Route path="produtos" element={sob(ProdutosPage)} />
        <Route path="blog" element={sob(BlogPage)} />
        <Route path="blog/todos" element={sob(BlogArquivoPage)} />
        <Route path="blog/:slug" element={sob(BlogPostPage)} />
        <Route path="fale-conosco" element={sob(FaleConoscoPage)} />
        <Route path="trabalhe-conosco" element={sob(TrabalheConoscoPage)} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
