// Dados das páginas de detalhe de segmento (rota /segmentos/:slug).
// Data-driven: `SegmentoDetalhePage` renderiza a partir daqui. Condomínios é o
// modelo (blueprint v2) — os próximos segmentos são apenas novas entradas.
//
// Papel da página: QUALIFICAR e ROTEAR (relevância + confiança + curadoria +
// captura). O aprofundamento fica nas páginas de solução — a página reaproveita
// stats/clients/testimonials e usa LAYOUTS VARIADOS (bento, split, timeline,
// depoimento com foto, cards com imagem) para fugir da monotonia de cards.
import {
  ScanFace, Wallet, ClipboardList, PlugZap,
  Search, Wrench, HandCoins, LifeBuoy,
} from 'lucide-react'
import { paths } from './links'

export const segmentDetails = {
  condominios: {
    name: 'Condomínios',
    nameSingular: 'condomínio',

    hero: {
      eyebrow: 'Segmentos · Condomínios',
      titleLead: 'Segurança e economia para o seu ',
      titleAccent: 'condomínio',
      subtitle:
        'Portaria inteligente, controle de acesso, comunicação e recarga de veículos elétricos em uma só plataforma — com quem entrega tecnologia há mais de 34 anos.',
      image: '/assets/solucoes/predio-hero.webp',
      imageAlt: 'Condomínio moderno atendido pela Zênite',
      // Tags espelham o que o subtítulo promete e as soluções recomendadas
      // (GuardIA, ConciergIA, Avant Charge) — sem termos genéricos sem lastro.
      // Pills ancorados nas EXTREMIDADES da imagem (cantos, encostando/atravessando
      // a moldura com recuo negativo) — não flutuando soltos dentro da foto.
      pills: [
        { label: 'Portaria inteligente', className: '-left-4 top-[7%]' },
        { label: 'Controle de acesso', className: '-right-4 top-[14%]' },
        { label: 'Carregador veicular', className: '-right-4 bottom-[12%]' },
        { label: 'Comunicação integrada', className: '-left-4 bottom-[7%]' },
      ],
    },

    // Bento "em resumo" — panorama do valor em um olhar (adapta o grid-resumo das
    // páginas de solução): imagem grande + 2 métricas + imagem vertical.
    summary: {
      eyebrow: 'Em resumo',
      titleLead: 'Um condomínio inteiro, ',
      titleAccent: 'sob controle',
      image: '/assets/solucoes/predio-lobby.webp',
      imageAlt: 'Lobby de condomínio com controle de acesso',
      imageVertical: '/assets/solucoes/predio-garagem-ev.webp',
      imageVerticalAlt: 'Garagem de condomínio com recarga de veículos elétricos',
      metricA: { prefix: 'até ', value: 50, suffix: '%', label: 'menos custo com portaria', note: 'referência de mercado' },
      metricB: { value: 100, suffix: '%', label: 'dos acessos registrados com data, hora e imagem' },
    },

    // "Por que a Zênite" em SPLIT (imagem + lista de features), não grade de cards.
    why: {
      eyebrow: 'Por que a Zênite',
      titleLead: 'Feito para a realidade de um ',
      titleAccent: 'condomínio',
      intro:
        'Do portão à garagem, uma só plataforma para proteger moradores, reduzir custos e valorizar o empreendimento — com gente de verdade do seu lado no dia a dia.',
      image: '/assets/solucoes/predio-piscina.webp',
      imageAlt: 'Área de lazer de condomínio moderno',
      items: [
        { icon: ScanFace, title: 'Portaria inteligente', text: 'Reconhecimento facial e QR Code liberam moradores em segundos e validam cada visitante.' },
        { icon: Wallet, title: 'Custo sob controle', text: 'Menos dependência de portaria presencial 24h — economia reinvestida no condomínio.' },
        { icon: ClipboardList, title: 'Rastreabilidade total', text: 'Cada entrada e saída fica registrada e consultável pelo síndico — prova na hora para qualquer prestação de contas.' },
        { icon: PlugZap, title: 'Pronto para o futuro', text: 'Recarga de veículos elétricos e automação predial que valorizam o empreendimento.' },
      ],
    },

    // Curadoria + hand-off (cards com imagem de fundo).
    solutions: ['guardia', 'conciergia', 'avant-charge', 'predio-inteligente'],

    // Processo de relacionamento em TIMELINE (não é o "como funciona" do produto).
    process: {
      eyebrow: 'Como trabalhamos',
      title: 'Do diagnóstico ao dia a dia, sem transtorno',
      steps: [
        { icon: Search, title: 'Diagnóstico gratuito', text: 'Visitamos o condomínio e desenhamos a solução para a sua realidade.' },
        { icon: Wrench, title: 'Instalação planejada', text: 'Implantação sem parar a rotina dos moradores.' },
        { icon: HandCoins, title: 'Operação assistida', text: 'Central de monitoramento, app para moradores e treinamento da equipe.' },
        { icon: LifeBuoy, title: 'Suporte de verdade', text: 'Acompanhamento contínuo, com 99,9% de disponibilidade.' },
      ],
    },

    // Bloco de destaque (cena de condomínio + frase-manifesto na VOZ DA ZÊNITE).
    // ⚠️ Não há depoimento real de síndico ainda — por isso NÃO atribuímos a citação
    // a um cliente (evita usar um cliente de outro segmento). Quando o cliente enviar
    // foto + depoimento de um síndico, trocar por um depoimento atribuído de verdade.
    testimonial: {
      quote:
        'Mais segurança para quem mora, menos preocupação para quem administra. É isso que a tecnologia da Zênite entrega ao seu condomínio.',
      name: 'Zênite Tech',
      role: 'Parceira de tecnologia para condomínios',
      photo: '/assets/solucoes/predio-lobby.webp',
    },

    faq: {
      title: 'Perguntas que toda ',
      titleAccent: 'assembleia',
      titleTail: ' faz',
      // Caixa que abre o WhatsApp com a dúvida já preenchida (igual às páginas de solução).
      ask: {
        placeholder: 'Tem uma dúvida sobre o seu condomínio? Escreva aqui…',
        fallbackMessage: 'Gostaria de saber mais sobre as soluções da Zênite para condomínios.',
      },
      items: [
        { q: 'E se faltar energia ou internet?', a: 'Trabalhamos com redundância (nobreak e link 4G) e protocolo de contingência. Para emergências, recomendamos manter um profissional de apoio presencial.' },
        { q: 'Precisa aprovar em assembleia?', a: 'Sim — e ajudamos com material técnico e apresentação para facilitar a decisão do conselho e dos condôminos.' },
        { q: 'Os dados dos moradores ficam seguros?', a: 'Sim. Todo o tratamento é feito em conformidade com a LGPD, com acesso restrito a imagens e biometria.' },
        { q: 'Vou precisar demitir os porteiros?', a: 'Não necessariamente. O modelo pode ser 100% remoto ou híbrido — muitos condomínios mantêm um profissional de apoio.' },
        { q: 'Quanto custa?', a: 'Depende do porte do condomínio. O diagnóstico gratuito traz uma proposta sob medida, com o retorno estimado.' },
      ],
    },

    cta: {
      title: 'Pronto para um condomínio mais seguro e econômico?',
      subtitle: 'Receba um diagnóstico gratuito e uma proposta sob medida — sem compromisso.',
    },
  },
}

export const hasSegmentDetail = (id) =>
  Object.prototype.hasOwnProperty.call(segmentDetails, id)

export const segmentDetailPath = (id) => `${paths.segmentos}/${id}`
