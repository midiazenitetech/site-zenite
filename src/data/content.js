import {
  MessageCircle,
  PhoneCall,
  ScanFace,
  Cctv,
  PlugZap,
  Store,
  HeartPulse,
  GraduationCap,
  Building2,
  UserCheck,
  Snowflake,
  Timer,
  Headset,
  Rocket,
  Users,
  LifeBuoy,
  MonitorPlay,
} from 'lucide-react'
import { paths, segmentosRoutes, social, contato } from './links.js'

// Navegação principal. `to` = rota interna (SPA); `external: true` abre o site oficial.
export const nav = [
  { label: 'Quem Somos', to: paths.quemSomos },
  { label: 'Segmentos', to: paths.segmentos },
  { label: 'Soluções', to: paths.solucoes },
  { label: 'Produtos', to: paths.produtos },
  { label: 'Blog', to: paths.blog },
]

export const stats = [
  { value: 34, prefix: '+', suffix: '', label: 'Anos de mercado' },
  { value: 160, prefix: '+', suffix: 'K', label: 'Equipamentos fornecidos' },
  { value: 2.8, prefix: '+', suffix: 'K', label: 'Clientes satisfeitos', decimals: 1 },
  { value: 99.9, prefix: '', suffix: '%', label: 'Uptime de disponibilidade', decimals: 1 },
]

// Portfólio de soluções (nomenclatura oficial da marca).
// `image` = imagem ÚNICA da solução, usada em TODO lugar onde o card/vitrine aparece
// (home, showcase de segmento, página Produtos). Escolhida para funcionar tanto como
// fundo full-bleed (object-cover) quanto contida (object-contain). Sem overrides por página.
// `href` sempre leva a uma conversa com especialista (páginas de detalhe: próximo passo).
export const solutions = [
  {
    id: 'conciergia',
    name: 'ConciergIA',
    title: 'Atendimento com IA conversacional',
    description:
      'WhatsApp, redes sociais e central telefônica em um único painel, com IA que atende, responde e qualifica clientes automaticamente, 24/7.',
    icon: Headset,
    image: '/assets/solucoes/conciergia-atendimento-ia.webp',
    tags: ['IA', 'WhatsApp', 'Telefonia'],
    href: paths.faleConosco,
    featured: true,
  },
  {
    id: 'whatsapp-com-ia',
    parent: 'conciergia',
    name: 'WhatsApp com IA',
    title: 'IA conversacional no WhatsApp',
    description:
      'A ZIPY IA conversa, qualifica, agenda e vende pelo WhatsApp 24h por dia, com API oficial Meta e múltiplos atendentes em um único número.',
    icon: MessageCircle,
    image: '/assets/solucoes/conciergia-atendente.webp',
    tags: ['Chatbot', 'IA', 'CRM'],
    href: paths.faleConosco,
    featured: true,
  },
  {
    id: 'pabx',
    parent: 'conciergia',
    name: 'PABX em Nuvem',
    title: 'Telefonia inteligente',
    description:
      'Ramais ilimitados, URA e gravação de chamadas sem central física. Escale a comunicação com qualidade de operadora.',
    icon: PhoneCall,
    image: '/assets/solucoes/pabx-atendente.webp',
    tags: ['VoIP', 'Ramais', 'URA'],
    href: paths.faleConosco,
  },
  {
    id: 'guardia',
    name: 'GuardIA',
    title: 'Segurança e controle de acesso com IA',
    description:
      'Vídeo-monitoramento inteligente que detecta eventos e dispara alertas em tempo real para proteger a sua operação.',
    icon: Cctv,
    image: '/assets/solucoes/guardia-catraca-horizontal.webp',
    tags: ['Vídeo', 'IA', 'Alertas'],
    href: paths.faleConosco,
    featured: true,
  },
  {
    id: 'escolas',
    parent: 'guardia',
    name: 'Escolas',
    title: 'Reconhecimento facial para escolas',
    description:
      'Entrada em 0,3 segundo, notificação instantânea para os pais e portaria blindada: segurança escolar que funciona sozinha.',
    icon: GraduationCap,
    image: '/assets/solucoes/escolas-plataforma.webp',
    tags: ['Educação', 'Segurança'],
    href: paths.faleConosco,
  },
  {
    id: 'painel-de-chamada',
    parent: 'guardia',
    name: 'Painel de Chamada',
    title: 'Saída escolar inteligente',
    description:
      'O responsável avisa que chegou pelo app, o aluno aparece no painel da escola e a saída só termina quando o sistema confirma a liberação.',
    icon: MonitorPlay,
    image: '/assets/solucoes/painel-chamada-aluna.webp',
    tags: ['Educação', 'App', 'Painel'],
    href: paths.faleConosco,
  },
  {
    id: 'camaras-frias',
    parent: 'guardia',
    name: 'Câmaras Frias',
    title: 'Monitoramento de temperatura',
    description:
      'Sensores e alertas de temperatura para câmaras frias, garantindo a conformidade e evitando perdas de produtos.',
    icon: Snowflake,
    image: '/assets/solucoes/camaras-frias-horizontal.webp',
    tags: ['IoT', 'Sensores'],
    href: paths.faleConosco,
  },
  {
    id: 'friosafe',
    parent: 'guardia',
    name: 'FrioSafe',
    title: 'Controle de exposição ao frio',
    description:
      'Transforma cada entrada e saída da câmara fria em controle ocupacional: permanência, pausa térmica, alertas, ocorrências e relatórios auditáveis.',
    icon: Timer,
    image: '/assets/solucoes/camaras-frias-solucao.webp',
    tags: ['Compliance', 'SST', 'Art. 253'],
    href: paths.faleConosco,
  },
  {
    id: 'avant-rh',
    name: 'Avant RH',
    title: 'Jornada sob controle',
    description:
      'Gestão de jornada e ponto eletrônico na nuvem, em conformidade com a legislação e com relatórios automáticos.',
    icon: UserCheck,
    image: '/assets/solucoes/avant-rh-ponto-eletronico.webp',
    tags: ['RH', 'Compliance'],
    href: paths.faleConosco,
    featured: true,
  },
  {
    id: 'avant-charge',
    name: 'Avant Charge',
    title: 'Mobilidade elétrica',
    description:
      'Estações de recarga para veículos elétricos, com gestão de consumo e monitoramento remoto para frotas e estabelecimentos.',
    icon: PlugZap,
    image: '/assets/solucoes/avant-charge-estacao.webp',
    tags: ['EV', 'Sustentável'],
    href: paths.faleConosco,
    featured: true,
  },
  {
    id: 'predio-inteligente',
    name: 'Prédio Inteligente',
    title: 'Automação predial',
    description:
      'Acesso, energia, climatização e segurança integrados em uma só plataforma para prédios e condomínios.',
    icon: Building2,
    image: '/assets/solucoes/predio-painel.webp',
    tags: ['Automação', 'IoT'],
    href: paths.faleConosco,
  },
]

// Portfólio completo (a home destaca alguns; /solucoes lista todos).
export const allSolutions = solutions

// Hierarquia das soluções: ConciergIA e GuardIA são as plataformas
// "guarda-chuva" (as entradas com `parent` são soluções inclusas nelas);
// Avant RH, Avant Charge e Prédio Inteligente são independentes.
const solutionById = Object.fromEntries(solutions.map((s) => [s.id, s]))
export const solutionsTree = solutions
  .filter((s) => !s.parent)
  .map((s) => ({
    solution: s,
    children: solutions.filter((c) => c.parent === s.id).map((c) => solutionById[c.id]),
  }))

// "Tudo o que você precisa" — soluções destacadas na home com foto/ícone contextual.
export const highlightIds = ['conciergia', 'guardia', 'avant-rh', 'avant-charge']

// Segmentos atendidos (foco da nova home). `image` = foto contextual quando há no acervo.
export const segments = [
  {
    id: 'condominios',
    label: 'Condomínios',
    icon: Building2,
    href: segmentosRoutes.condominiosResidenciais,
    image: '/assets/ambientes/fachada.webp',
    description:
      'Portaria remota, prédio inteligente, recarga veicular e monitoramento para moradores e visitantes.',
    solutions: ['conciergia', 'guardia', 'avant-charge', 'predio-inteligente'],
  },
  {
    id: 'escolas',
    label: 'Escolas',
    icon: GraduationCap,
    href: segmentosRoutes.escolas,
    image: '/assets/segmentos/escolas.webp',
    description:
      'Segurança escolar, controle de entrada e comunicação ágil com as famílias.',
    solutions: ['escolas', 'conciergia', 'avant-rh', 'whatsapp-com-ia'],
  },
  {
    id: 'clinicas',
    label: 'Clínicas',
    icon: HeartPulse,
    href: segmentosRoutes.consultoriosClinicas,
    image: '/assets/ambientes/recepcao.webp',
    description:
      'Agendamento no WhatsApp com IA, telefonia profissional e acesso seguro para o ambiente de saúde.',
    solutions: ['whatsapp-com-ia', 'pabx', 'conciergia', 'avant-rh'],
  },
  {
    id: 'comercio-servicos',
    label: 'Comércio & Serviços',
    icon: Store,
    href: segmentosRoutes.comercioIndustrias,
    // ⚠️ DEMONSTRATIVA (Unsplash): imagem de comércio/PDV como ilustração até o
    // cliente enviar uma foto real do segmento. Trocar quando disponível.
    image: '/assets/segmentos/comercio-servicos-demo.webp',
    description:
      'Atendimento inteligente, telefonia, monitoramento e gestão de jornada para operações que não podem parar.',
    solutions: ['whatsapp-com-ia', 'pabx', 'guardia', 'avant-rh'],
  },
]

// Diferenciais — "Um parceiro de tecnologia, não mais um fornecedor."
export const differentials = [
  { icon: Headset, title: 'Atendimento', text: 'Time próximo e humano, que atende rápido e fala a sua língua.' },
  { icon: Rocket, title: 'Implantação', text: 'Do diagnóstico ao go-live sem travar a sua operação.' },
  { icon: Users, title: 'Especialistas', text: 'Profissionais certificados que conhecem o seu segmento.' },
  { icon: LifeBuoy, title: 'Suporte', text: 'Acompanhamento contínuo, com 99,9% de disponibilidade.' },
]

// Bloco Plataforma — benefícios da integração ("Várias soluções. Apenas um
// ecossistema."). Três colunas, cada uma com sua ilustração (acervo em
// /assets/plataforma).
export const platformBenefits = [
  {
    image: '/assets/plataforma/tudo-integrado.webp',
    title: 'Tudo integrado',
    text: 'Acesso, comunicação, segurança e gestão conversando entre si, num só lugar.',
  },
  {
    image: '/assets/plataforma/mais-eficiencia.webp',
    title: 'Mais eficiência',
    text: 'Menos ferramentas soltas e mais produtividade no dia a dia da sua equipe.',
  },
  {
    image: '/assets/plataforma/lgpd.webp',
    title: 'Dados seguros',
    text: 'Infraestrutura em nuvem confiável e em conformidade com a LGPD.',
  },
]

// Depoimentos reais (vídeos no canal @ZeniteTech). Capas baixadas do site.
export const testimonials = [
  {
    client: 'Colégio New Way',
    segment: 'Educação',
    solution: 'Relógio de Ponto',
    poster: '/assets/depoimentos/colegio-new-way-video.webp',
    href: social.youtube,
  },
  {
    client: 'Roberto Peixoto Advocacia',
    segment: 'Jurídico',
    solution: 'WhatsApp e PABX',
    poster: '/assets/depoimentos/roberto-peixoto-video.webp',
    href: social.youtube,
  },
  {
    client: 'Guaraves',
    segment: 'Indústria',
    solution: 'PABX em Nuvem',
    poster: '/assets/depoimentos/guaraves-video.webp',
    href: social.youtube,
  },
  {
    client: 'Clínica do Coração',
    segment: 'Saúde',
    solution: 'PABX em Nuvem',
    poster: '/assets/depoimentos/clinica-do-coracao-video.webp',
    href: social.youtube,
  },
  {
    client: 'Assessoria Contábil',
    segment: 'Contabilidade',
    solution: 'PABX em Nuvem',
    poster: '/assets/depoimentos/assessoria-contabil-video.webp',
    href: social.youtube,
  },
]

// Depoimentos escritos (falas de clientes) — seção "Quem usa, recomenda".
export const writtenTestimonials = [
  {
    quote:
      'Centralizamos todo o atendimento no WhatsApp e a diferença foi imediata: menos ligações perdidas e pacientes muito mais satisfeitos.',
    name: 'Clínica Top',
    role: 'Saúde · WhatsApp com IA',
    rating: 5,
  },
  {
    quote:
      'A telefonia em nuvem deu à clínica uma cara profissional. Nunca mais perdemos uma chamada e o suporte da Zênite é sempre rápido.',
    name: 'Clínica do Coração',
    role: 'Saúde · PABX em Nuvem',
    rating: 5,
  },
  {
    quote:
      'O controle de ponto ficou simples e em conformidade. A implantação foi tranquila e a equipe adotou sem resistência.',
    name: 'Colégio New Way',
    role: 'Educação · Avant RH',
    rating: 5,
  },
  {
    quote:
      'Com o PABX em nuvem integramos várias unidades em um só número. Ganhamos organização e reduzimos custos de telefonia.',
    name: 'Guaraves',
    role: 'Indústria · PABX em Nuvem',
    rating: 5,
  },
  {
    quote:
      'O controle de acesso trouxe segurança de verdade para o consultório, com registro de tudo e sem burocracia para os pacientes.',
    name: 'Dra. Fabíola Dunda',
    role: 'Saúde · ConciergIA',
    rating: 5,
  },
  {
    quote:
      'Atendimento e telefonia funcionando juntos mudaram nossa rotina. Hoje respondemos os clientes muito mais rápido.',
    name: 'Assessoria Contábil',
    role: 'Contabilidade · WhatsApp com IA',
    rating: 5,
  },
]

// Depoimentos em vídeo — carrossel "Quem usa, recomenda".
// Clientes reais que gravaram depoimento no Instagram (@zenite.tech). Cada card
// leva ao Reel correspondente. Fala = trecho curto extraído do próprio vídeo;
// foto = frame do Reel (rosto enquadrado, sem a legenda). Acervo em
// /assets/depoimentos/reels.
export const videoTestimonials = [
  {
    id: 'newway',
    quote: 'Temos todo o controle da entrada e da saída dos nossos alunos.',
    name: 'Gardênia Sabóia',
    role: 'Coordenadora',
    org: 'Colégio New Way',
    photo: '/assets/depoimentos/reels/gardenia-newway.webp',
    url: 'https://www.instagram.com/zenite.tech/reel/CzthWTULH5e/',
  },
  {
    id: 'guaraves',
    quote: 'Migramos para a nuvem e a solução é outra.',
    name: 'Fabio Coutinho',
    role: 'Diretor Comercial',
    org: 'Grupo Guaraves',
    photo: '/assets/depoimentos/reels/fabio-guaraves.webp',
    url: 'https://www.instagram.com/zenite.tech/reel/C6L2eBLrck-/',
  },
  {
    id: 'peixoto',
    quote: 'A solução da Zênite, a do WhatsApp, foi simplesmente fantástica.',
    name: 'Dr. Roberto Peixoto',
    role: 'Advogado',
    org: 'Roberto Peixoto Advocacia',
    photo: '/assets/depoimentos/reels/roberto-peixoto.webp',
    url: 'https://www.instagram.com/zenite.tech/reel/C7B_dq6LaZm/',
  },
  {
    id: 'assessoria',
    quote: 'No acesso interno, cada pessoa se identifica pela biometria.',
    name: 'Roberto Cavalcante',
    role: 'Contador',
    org: 'Assessoria Contábil',
    photo: '/assets/depoimentos/reels/roberto-cavalcante.webp',
    url: 'https://www.instagram.com/zenite.tech/reel/C8cGxoYRugC/',
  },
  {
    id: 'aprender',
    quote: 'A escola precisa se renovar sempre, e acredito nessa parceria.',
    name: 'Edma Dantas',
    role: 'Diretora Educacional',
    org: 'Escola Aprender',
    photo: '/assets/depoimentos/reels/edma-aprender.webp',
    url: 'https://www.instagram.com/zenite.tech/reel/DD7AqadI5E2/',
  },
]

// Logos/imagens de clientes atendidos (acervo em /assets/clientes).
export const clients = [
  { name: 'Guaraves', logo: '/assets/clientes/guaraves.webp' },
  { name: 'Colégio New Way', logo: '/assets/clientes/colegio-new-way.webp' },
  { name: 'Colégio GGE', logo: '/assets/clientes/colegio-gge.webp' },
  { name: 'Colégio INA', logo: '/assets/clientes/colegio-ina.webp' },
  { name: 'Colégio ISO', logo: '/assets/clientes/colegio-iso.webp' },
  { name: 'Clínica Top', logo: '/assets/clientes/clinica-top.webp' },
  { name: 'Dra. Fabíola Dunda', logo: '/assets/clientes/dra-fabiola-dunda.webp' },
  { name: 'Assessoria Contábil', logo: '/assets/clientes/assessoria.webp' },
  { name: 'Francisco', logo: '/assets/clientes/francisco.webp' },
]

// Fotos reais da sede (acervo em /assets/ambientes).
export const environments = [
  { src: '/assets/ambientes/fachada.webp', alt: 'Fachada da sede da Zênite Tech' },
  { src: '/assets/ambientes/recepcao.webp', alt: 'Recepção da Zênite Tech' },
  { src: '/assets/ambientes/sala-de-reuniao.webp', alt: 'Sala de reunião da Zênite Tech' },
  { src: '/assets/ambientes/letreiro-fachada.webp', alt: 'Letreiro na fachada da Zênite Tech' },
]

// Valores da empresa (usados na página Quem Somos).
export const values = [
  {
    title: 'Cliente no centro',
    text: 'Cada solução nasce de um problema real do cliente, e a gente só descansa quando funciona.',
  },
  {
    title: 'Tecnologia com propósito',
    text: 'Inovação que resolve, não que complica. Simples de usar, poderosa por dentro.',
  },
  {
    title: 'Relação de longo prazo',
    text: 'Não vendemos e sumimos. Acompanhamos a operação e evoluímos junto com você.',
  },
  {
    title: 'Compromisso com resultado',
    text: 'Medimos o sucesso pelo impacto que geramos no dia a dia do seu negócio.',
  },
]

export const contact = {
  email: contato.email,
  emailHref: contato.emailHref,
  phone: contato.telefone,
  phoneHref: contato.telefoneHref,
  whatsapp: contato.whatsapp,
  socials: [
    { label: 'Instagram', href: social.instagram },
    { label: 'Facebook', href: social.facebook },
    { label: 'YouTube', href: social.youtube },
  ],
}
