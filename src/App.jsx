import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import SolucoesPage from './pages/SolucoesPage'
import SolucaoDetalhePage from './pages/SolucaoDetalhePage'
import QuemSomosPage from './pages/QuemSomosPage'
import SegmentosPage from './pages/SegmentosPage'
import SegmentoDetalhePage from './pages/SegmentoDetalhePage'
import FaleConoscoPage from './pages/FaleConoscoPage'
import ProdutosPage from './pages/ProdutosPage'
import BlogPage from './pages/BlogPage'
import BlogArquivoPage from './pages/BlogArquivoPage'
import BlogPostPage from './pages/BlogPostPage'
import TrabalheConoscoPage from './pages/TrabalheConoscoPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="solucoes" element={<SolucoesPage />} />
        <Route path="solucoes/:slug" element={<SolucaoDetalhePage />} />
        <Route path="segmentos" element={<SegmentosPage />} />
        <Route path="segmentos/:slug" element={<SegmentoDetalhePage />} />
        <Route path="quem-somos" element={<QuemSomosPage />} />
        <Route path="produtos" element={<ProdutosPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/todos" element={<BlogArquivoPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="fale-conosco" element={<FaleConoscoPage />} />
        <Route path="trabalhe-conosco" element={<TrabalheConoscoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
