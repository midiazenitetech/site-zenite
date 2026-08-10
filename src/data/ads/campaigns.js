// INVENTÁRIO DE ANÚNCIOS do blog.
//
// Cada campanha é exibida de forma DIRECIONADA: o motor (`src/lib/ads.js`) pontua
// as campanhas contra o post que está sendo lido (categoria, slug, palavras do
// título) e mostra a de maior pontuação em cada posição.
//
// ---------------------------------------------------------------------------
// COMO PUBLICAR UMA ARTE (jpg / png / webp / gif animado)
// ---------------------------------------------------------------------------
// 1. Salve o arquivo em `public/assets/ads/` no tamanho exato do formato
//    (ver `public/assets/ads/README.md`).
// 2. Aponte o caminho em `criativos`, usando a chave do formato:
//
//    criativos: {
//      leaderboard:     '/assets/ads/guardia-728x90.jpg',
//      meiaPagina:      '/assets/ads/guardia-300x600.gif',   // gif animado: ok
//      bannerMovel:     '/assets/ads/guardia-320x100.jpg',
//    }
//
// 3. Formato sem arte cai automaticamente no CRIATIVO-CASA (bloco desenhado em
//    HTML com a identidade da marca). Ou seja: dá para publicar as artes aos
//    poucos, sem nunca deixar um espaço vazio no ar.
//
// ---------------------------------------------------------------------------
// DIRECIONAMENTO (`alvo`)
// ---------------------------------------------------------------------------
//   categorias: ids de `blogCategories` (posts.js)     → +50 pontos
//   posts:      slugs específicos                      → +100 pontos
//   palavras:   termos no título/resumo do artigo      → +25 pontos
//   global:     true = pode aparecer em qualquer post  → +5 pontos
//   peso:       ajuste manual de prioridade (0–50)
//
// `tipo`: 'casa' (a própria Zênite) ou 'parceiro' (anunciante externo — recebe o
// rótulo "Publicidade" e `rel="sponsored"`).
//
// LIMITE DE COPY (vale só para o criativo-casa; com arte real, não se aplica):
//   titulo    → até ~50 caracteres. As faixas de 728×90 e 320×100 têm pouca
//               altura e cortam o que passar disso.
//   subtitulo → até ~90 caracteres. No bloco de 300×250 ele aparece em 2 linhas.

import {
  Bot,
  Building2,
  Fingerprint,
  GraduationCap,
  BellRing,
  MessagesSquare,
  PhoneCall,
  PlugZap,
  ShieldCheck,
  Thermometer,
  Clock,
  Sparkles,
} from 'lucide-react'

export const adCampaigns = [
  {
    id: 'guardia',
    nome: 'GuardIA — controle de acesso com IA',
    tipo: 'casa',
    href: '/solucoes/guardia',
    icone: ShieldCheck,
    tom: 'navy',
    titulo: 'Quem entra, quando entra e com qual autorização.',
    subtitulo: 'Controle de acesso com reconhecimento facial e IA.',
    cta: 'Conhecer o GuardIA',
    alt: 'GuardIA: controle de acesso com reconhecimento facial da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['seguranca-acesso', 'condominios', 'academias'],
      palavras: ['acesso', 'catraca', 'facial', 'portaria', 'câmera', 'vigilância', 'segurança'],
      peso: 10,
    },
  },
  {
    id: 'escola-segura',
    nome: 'Escola Segura — reconhecimento facial',
    tipo: 'casa',
    href: '/solucoes/escolas',
    icone: GraduationCap,
    tom: 'petroleo',
    titulo: 'A entrada e a saída de cada aluno, registradas.',
    subtitulo: 'Reconhecimento facial e aviso aos responsáveis em tempo real.',
    cta: 'Ver Escola Segura',
    alt: 'Escola Segura: reconhecimento facial para escolas, da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['escolas-educacao'],
      palavras: ['escola', 'aluno', 'colégio', 'educação', 'responsável', 'sala de aula'],
      peso: 12,
    },
  },
  {
    id: 'painel-de-chamada',
    nome: 'Painel de chamada — saída escolar e senhas',
    tipo: 'casa',
    href: '/solucoes/painel-de-chamada',
    icone: BellRing,
    tom: 'ciano',
    titulo: 'Fila organizada e chamada na tela.',
    subtitulo: 'Painel de chamada para saída escolar e recepção de clínicas.',
    cta: 'Ver o painel',
    alt: 'Painel de chamada da Zênite Tech para saída escolar e recepções.',
    criativos: {},
    alvo: {
      categorias: ['escolas-educacao', 'saude'],
      palavras: ['fila', 'senha', 'recepção', 'saída', 'espera', 'atendimento presencial'],
      peso: 6,
    },
  },
  {
    id: 'conciergia',
    nome: 'ConciergIA — atendimento com IA',
    tipo: 'casa',
    href: '/solucoes/conciergia',
    icone: Bot,
    tom: 'petroleo',
    titulo: 'Atendimento que não dorme nem perde o histórico.',
    subtitulo: 'IA conversacional atendendo pelos seus canais, 24 horas por dia.',
    cta: 'Conhecer a ConciergIA',
    alt: 'ConciergIA: atendimento com inteligência artificial da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['atendimento-ia'],
      palavras: ['atendimento', 'chatbot', 'inteligência artificial', 'ia', 'cliente'],
      peso: 10,
    },
  },
  {
    id: 'whatsapp-com-ia',
    nome: 'WhatsApp com IA',
    tipo: 'casa',
    href: '/solucoes/whatsapp-com-ia',
    icone: MessagesSquare,
    tom: 'claro',
    titulo: 'Seu WhatsApp vira processo, não bagunça.',
    subtitulo: 'Multiatendimento com IA: um número, vários atendentes, histórico completo.',
    cta: 'Ver como funciona',
    alt: 'WhatsApp com IA e multiatendimento da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['atendimento-ia'],
      palavras: ['whatsapp', 'mensagem', 'multiatendimento', 'comunicação', 'conversa'],
      peso: 8,
    },
  },
  {
    id: 'pabx',
    nome: 'PABX em nuvem',
    tipo: 'casa',
    href: '/solucoes/pabx',
    icone: PhoneCall,
    tom: 'petroleo',
    titulo: 'O telefone da empresa vai com a equipe.',
    subtitulo: 'PABX em nuvem com ramais, gravação e relatórios de chamada.',
    cta: 'Conhecer o PABX',
    alt: 'PABX em nuvem da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['atendimento-ia', 'tecnologia-inovacao'],
      palavras: ['telefone', 'pabx', 'ramal', 'ligação', 'chamada', 'nuvem'],
      peso: 6,
    },
  },
  {
    id: 'avant-rh',
    nome: 'Avant RH — ponto eletrônico',
    tipo: 'casa',
    href: '/solucoes/avant-rh',
    icone: Clock,
    tom: 'navy',
    titulo: 'Fechamento de folha sem planilha e sem discussão.',
    subtitulo: 'Ponto eletrônico com registro facial, app e espelho automático.',
    cta: 'Ver o Avant RH',
    alt: 'Avant RH: ponto eletrônico e gestão de jornada da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['ponto-rh', 'academias'],
      palavras: ['ponto', 'jornada', 'folha', 'rh', 'colaborador', 'hora extra', 'clt'],
      peso: 12,
    },
  },
  {
    id: 'avant-charge',
    nome: 'Avant Charge — recarga veicular',
    tipo: 'casa',
    href: '/solucoes/avant-charge',
    icone: PlugZap,
    tom: 'ciano',
    titulo: 'Carregador elétrico que cobra sozinho.',
    subtitulo: 'Infraestrutura de recarga com gestão, rateio e cobrança por uso.',
    cta: 'Ver o Avant Charge',
    alt: 'Avant Charge: estações de recarga de veículos elétricos da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['mobilidade-eletrica', 'frotas-logistica'],
      palavras: ['elétrico', 'recarga', 'carregador', 'veículo', 'frota', 'carro'],
      peso: 12,
    },
  },
  {
    id: 'predio-inteligente',
    nome: 'Prédio Inteligente',
    tipo: 'casa',
    href: '/solucoes/predio-inteligente',
    icone: Building2,
    tom: 'claro',
    titulo: 'O condomínio inteiro em um só painel.',
    subtitulo: 'Portaria, acesso, reservas e automação predial integrados.',
    cta: 'Conhecer a solução',
    alt: 'Prédio Inteligente: automação predial e portaria da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['condominios'],
      palavras: ['condomínio', 'síndico', 'morador', 'portaria', 'prédio', 'automação'],
      peso: 10,
    },
  },
  {
    id: 'camaras-frias',
    nome: 'Monitoramento de câmaras frias',
    tipo: 'casa',
    href: '/solucoes/camaras-frias',
    icone: Thermometer,
    tom: 'petroleo',
    titulo: 'Temperatura fora da faixa? Você sabe na hora.',
    subtitulo: 'Monitoramento contínuo com alerta automático e histórico auditável.',
    cta: 'Ver monitoramento',
    alt: 'Monitoramento de temperatura de câmaras frias da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['saude', 'frotas-logistica'],
      palavras: ['temperatura', 'câmara fria', 'vacina', 'refrigeração', 'anvisa', 'medicamento'],
      peso: 8,
    },
  },
  {
    id: 'biometria-academias',
    nome: 'Acesso por biometria em academias',
    tipo: 'casa',
    href: '/segmentos/comercio-servicos',
    icone: Fingerprint,
    // Único uso do roxo no inventário — a marca reserva a cor para ênfase rara,
    // e esta campanha cobre só a categoria Academias (4 posts).
    tom: 'roxo',
    titulo: 'Catraca liberada só para quem está em dia.',
    subtitulo: 'Acesso integrado ao seu sistema de mensalidades.',
    cta: 'Falar com um especialista',
    alt: 'Controle de acesso por biometria para academias, da Zênite Tech.',
    criativos: {},
    alvo: {
      categorias: ['academias'],
      palavras: ['academia', 'aluno', 'mensalidade', 'inadimplência', 'treino'],
      peso: 6,
    },
  },
  {
    id: 'institucional',
    nome: 'Zênite Tech — institucional (cobertura geral)',
    tipo: 'casa',
    href: '/fale-conosco',
    icone: Sparkles,
    tom: 'navy',
    titulo: '34 anos resolvendo o que trava a operação.',
    subtitulo: 'Diagnóstico gratuito com um especialista da Zênite Tech.',
    cta: 'Falar com um especialista',
    alt: 'Zênite Tech: tecnologia para empresas há mais de 34 anos.',
    criativos: {},
    alvo: {
      global: true,
      peso: 0,
    },
  },
]

// Índice auxiliar para busca rápida por id.
export const campanhaPorId = (id) => adCampaigns.find((c) => c.id === id) ?? null
