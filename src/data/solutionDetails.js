import {
  ScanFace, Cctv, UserCheck, Layers, DoorOpen, UserPlus, ClipboardCheck,
  Bell, PhoneCall, Clock, Award, Headset, Rocket, ShieldCheck, QrCode, Zap, Users,
  Smartphone, VolumeX, KeyRound, MonitorPlay, GraduationCap, LayoutGrid,
  MessageCircle, Bot, TrendingUp, Star, TrendingDown, Voicemail, Cloud, Globe, Search,
  Snowflake, Thermometer, Fingerprint, CalendarClock, FileText,
  Timer, Hourglass, BellRing, FileCheck2, FileSpreadsheet, Activity,
  TriangleAlert, History, Scale, HardHat,
  PlugZap, BatteryCharging, CreditCard, Leaf, Building2, Lightbulb, Package, Droplets,
} from 'lucide-react'
import { paths, contato } from './links.js'

// ============================================================
// Conteúdo das páginas de DETALHE de solução (modelo replicável).
// Estrutura de 12 blocos (fluxo de landing aprovado). Adicionar uma nova
// solução detalhada = adicionar uma entrada aqui com as mesmas chaves.
// ============================================================

export const solutionDetails = {
  guardia: {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Segurança e Controle de Acesso',
      titleLead: 'GuardIA: segurança e controle de acesso ',
      titleAccent: 'com inteligência',
      subtitle:
        'Proteja seus ambientes com reconhecimento facial, videomonitoramento inteligente e gestão centralizada de acessos para escolas, condomínios, empresas e espaços públicos.',
      primaryCta: { label: 'Solicitar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { value: '< 1s', label: 'reconhecimento facial', icon: Zap },
        { count: 50, suffix: ' mil', label: 'faces por equipamento', icon: Users },
        { count: 100, suffix: '%', label: 'acessos rastreados', icon: ClipboardCheck },
        { value: '24/7', label: 'monitoramento', icon: Cctv },
      ],
    },

    // 2 — Resultados comprovados (bento: imagem + métrica + depoimento + imagem)
    proofGrid: {
      eyebrow: 'Resultados comprovados',
      title: 'Segurança que se ',
      titleAccent: 'comprova na prática',
      horizontalImage: '/assets/solucoes/guardia-catraca-horizontal.webp',
      horizontalImageLabel: 'Pessoas passando pelas catracas com reconhecimento facial da GuardIA',
      verticalImage: '/assets/solucoes/guardia-catraca-vertical.webp',
      verticalImageLabel: 'Aluna sendo reconhecida pela catraca facial da GuardIA na escola',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/colegio-new-way.webp', alt: 'Colégio New Way' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/dra-fabiola-dunda.webp', alt: 'Dra. Fabíola Dunda' },
        ],
      },
      testimonial: {
        quote: 'Sabemos exatamente quem entra e sai, em tempo real.',
        author: 'Gardênia',
        role: 'Coordenadora Administrativa',
        org: 'Colégio New Way',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Você reconhece esses ',
      titleAccent: 'problemas?',
      intensifier: 'Cada acesso sem controle é uma brecha aberta, e o risco só cresce a cada dia que passa.',
      cta: { label: 'Eu quero resolver', to: paths.faleConosco },
      items: [
        'Chaves, senhas e crachás que se perdem, copiam ou emprestam',
        'Ninguém sabe ao certo quem entrou, quando e por onde',
        'Visitantes e prestadores gerenciados no papel',
        'Filas e portaria manual travando a operação',
        'Câmeras que só gravam, sem alertas na hora que importa',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine sua operação 100% segura, sem chaves, sem senhas e sem filas.',
      title: 'Conheça a ',
      titleAccent: 'GuardIA',
      desc: 'A plataforma de controle de acesso da Zênite que reúne reconhecimento facial, biometria, QR Code e videomonitoramento com IA em um só lugar.',
      image: '/assets/solucoes/guardia-solucao.webp',
      imageLabel: 'Moradora sendo reconhecida pelo leitor facial da GuardIA na entrada do condomínio',
      points: [
        { title: '+ Segurança', text: 'Cada acesso é validado e registrado, com rastreabilidade completa.' },
        { title: '+ Agilidade', text: 'A liberação acontece em menos de 1 segundo, sem filas.' },
      ],
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque (foto da pessoa ao fundo, com fades laterais)
    // ⚠️ TESTE: atribuição anônima + foto de banco genérico (placeholder). Trocar por
    // depoimento real (foto + nome) quando o cliente liberar.
    featured: {
      quote: 'Sabemos exatamente quem entra e sai da escola, em tempo real, e os alunos só saem com responsáveis autorizados.',
      author: 'Direção Escolar',
      role: 'Educação',
      org: 'Rede de ensino',
      photo: '/assets/depoimentos/genericos/mulher-meia-idade-parda.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Do rosto ao acesso, em ',
      titleAccent: 'segundos',
      subtitle: 'Sem cartão, sem fila e sem burocracia: a tecnologia trabalha nos bastidores.',
      steps: [
        { icon: UserPlus, title: 'Cadastro único', text: 'O rosto ou a biometria é registrado uma só vez, com segurança.' },
        { icon: ScanFace, title: 'Reconhecimento', text: 'A pessoa se aproxima e a IA identifica em menos de 1 segundo.' },
        { icon: DoorOpen, title: 'Acesso liberado', text: 'Catraca, porta ou cancela abrem sozinhas para quem tem permissão.' },
        { icon: ClipboardCheck, title: 'Registro automático', text: 'Quem entrou, quando e onde: tudo fica registrado para consulta.' },
      ],
      cta: { label: 'Quero ver funcionando', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'O que muda',
      title: 'De um risco diário a uma ',
      titleAccent: 'operação sob controle',
      subtitle: 'Veja o que muda quando a GuardIA entra na sua operação.',
      beforeLabel: 'Sem a GuardIA',
      afterLabel: 'Com a GuardIA',
      before: [
        'Chaves e crachás fáceis de perder ou copiar',
        'Sem saber quem entrou ou saiu',
        'Portaria manual e filas',
        'Câmeras que só gravam',
        'Custo alto com segurança tradicional',
      ],
      after: [
        'Identificação precisa e 100% rastreável',
        'Histórico completo: quem, quando e onde',
        'Liberação automática em menos de 1s',
        'Alertas inteligentes em tempo real',
        'Menos custo com portaria e mais eficiência',
      ],
      cta: { label: 'Quero essa transformação', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Mais que tecnologia, um ',
      titleAccent: 'parceiro',
      subtitle: 'Há mais de 34 anos entregando segurança e tecnologia para empresas de todos os portes.',
      items: [
        { icon: Award, title: '34 anos de mercado', text: 'Experiência sólida e tecnologia própria, com milhares de projetos entregues.' },
        { icon: Headset, title: 'Suporte humano', text: 'Time próximo que atende rápido e acompanha toda a implantação.' },
        { icon: ShieldCheck, title: 'Confiança e LGPD', text: '99,9% de disponibilidade e conformidade total na gestão de dados.' },
        { icon: Rocket, title: 'Implantação ágil', text: 'Do diagnóstico ao go-live sem travar a sua operação.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Uma plataforma completa de controle de acesso e monitoramento, pronta para integrar ao que a sua operação já usa.',
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
      items: [
        { icon: ScanFace, label: 'Reconhecimento facial em < 1s' },
        { icon: DoorOpen, label: 'Controle de catracas, portas e cancelas' },
        { icon: QrCode, label: 'Biometria, QR Code e cartão RFID' },
        { icon: UserCheck, label: 'Gestão de visitantes e prestadores' },
        { icon: Cctv, label: 'Monitoramento com IA e alertas' },
        { icon: Bell, label: 'Notificações em tempo real' },
        { icon: Layers, label: 'Painel centralizado multi-unidades' },
        { icon: Clock, label: 'Integração com ponto eletrônico' },
        { icon: PhoneCall, label: 'Integração com PABX e alarmes' },
        { icon: ShieldCheck, label: 'Conformidade com a LGPD' },
      ],
    },

    // 10 — Cases e depoimentos (selecionáveis)
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Colégio New Way', logo: '/assets/clientes/colegio-new-way.webp',
          author: 'Gardênia', role: 'Coordenadora Administrativa', location: 'João Pessoa/PB',
          quote: 'A segurança da nossa escola mudou de patamar. Hoje sabemos exatamente quem entra e sai, em tempo real, e sem burocracia para as famílias.',
        },
        {
          org: 'Clínica Top', logo: '/assets/clientes/clinica-top.webp',
          author: 'Equipe de Recepção', role: 'Atendimento', location: 'Recife/PE',
          quote: 'O controle de acesso trouxe segurança de verdade para o consultório, com registro de tudo e sem burocracia para os pacientes.',
        },
        {
          org: 'Guaraves', logo: '/assets/clientes/guaraves.webp',
          author: 'Coordenação', role: 'Operações', location: 'Guarabira/PB',
          quote: 'Integramos o controle de acesso a várias unidades em um só painel. Ganhamos organização e reduzimos custos com portaria.',
        },
      ],
    },

    // 11 — Perguntas frequentes (acordeão + caixa de dúvida via WhatsApp)
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'Em quanto tempo o acesso é liberado?',
          a: 'O reconhecimento facial identifica a pessoa em menos de 1 segundo e a catraca, porta ou cancela abre automaticamente para quem tem permissão, sem cartão, sem senha e sem fila.',
        },
        {
          q: 'A GuardIA está em conformidade com a LGPD?',
          a: 'Sim. Os dados e as biometrias são tratados em conformidade total com a LGPD, com gestão segura das informações e 99,9% de disponibilidade da plataforma.',
        },
        {
          q: 'Integra com os equipamentos e sistemas que já uso?',
          a: 'Sim. A GuardIA controla catracas, portas e cancelas e se integra ao ponto eletrônico, ao PABX e aos alarmes, tudo em um painel centralizado, inclusive para várias unidades.',
        },
        {
          q: 'Quantas pessoas posso cadastrar?',
          a: 'Cada equipamento reconhece até 50 mil faces cadastradas, com registro completo de quem entrou, quando e por onde: 100% dos acessos rastreados.',
        },
        {
          q: 'Como funciona para visitantes e prestadores de serviço?',
          a: 'A gestão é digital: cadastro rápido e liberação por reconhecimento facial, QR Code ou cartão RFID, com rastreabilidade completa, sem papel e sem fichas na portaria.',
        },
        {
          q: 'A implantação atrapalha a rotina da operação?',
          a: 'Não. A implantação é ágil, do diagnóstico ao go-live, sem travar a sua operação, e nosso time acompanha de perto cada etapa, com suporte humano e próximo.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pelo site e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Proteja seus ambientes com inteligência',
      text: 'Fale com nosso time e descubra como a GuardIA pode transformar a segurança e o controle de acesso da sua organização.',
      primaryCta: { label: 'Solicitar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar pelo WhatsApp', href: contato.whatsapp },
    },
  },

  'painel-de-chamada': {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Saída Escolar Inteligente',
      badgeIcon: GraduationCap,
      titleLead: 'O fim do tumulto na saída dos alunos ',
      titleAccent: 'com o Painel de Chamadas',
      subtitle:
        'Transforme o momento mais crítico da rotina escolar em um processo organizado, seguro e totalmente rastreável.',
      primaryCta: { label: 'Agendar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { count: 1, label: 'app para pais e gestores', icon: Smartphone },
        { count: 0, label: 'filas e gritos na saída', icon: VolumeX },
        { count: 100, suffix: '%', label: 'saídas registradas', icon: ClipboardCheck },
        { count: 34, prefix: '+', label: 'anos de experiência Zênite', icon: Award },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/painel-chamada-painel.webp',
      horizontalImageLabel: 'Painel de chamada em TV exibindo os alunos chamados na escola',
      verticalImage: '/assets/solucoes/painel-chamada-aluna.webp',
      verticalImageLabel: 'Aluna correndo para o responsável na saída da escola',
      metric: {
        count: 32,
        prefix: '+',
        label: 'escolas atendidas',
        sub: 'no Nordeste',
        logos: [
          { src: '/assets/clientes/colegio-new-way.webp', alt: 'Colégio New Way' },
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/dra-fabiola-dunda.webp', alt: 'Dra. Fabíola Dunda' },
        ],
      },
      testimonial: {
        quote: 'A Zênite só trouxe facilidade para o nosso trabalho.',
        author: 'Gardênia',
        role: 'Coordenadora Administrativa',
        org: 'Colégio New Way',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O desafio',
      title: 'Isso acontece na sua ',
      titleAccent: 'escola?',
      intensifier:
        'A saída escolar é o momento mais vulnerável da operação. Muitas escolas controlam quem entra, mas poucas controlam quem sai com segurança e rastreabilidade.',
      cta: { label: 'Veja como resolver', to: paths.faleConosco },
      items: [
        'Funcionários chamando alunos pelo nome no meio do pátio',
        'Filas de carros crescendo diariamente na frente da escola',
        'Pais aguardando sem saber quando seus filhos serão liberados',
        'Chamadas por voz, rádio e WhatsApp, sem fluxo padronizado',
        'Gestão às cegas, sem dados reais',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'E se a saída da sua escola funcionasse sozinha?',
      title: 'Painel de Chamada Escolar ',
      titleAccent: 'Inteligente',
      desc: 'Transformando um dos momentos mais críticos da rotina escolar em um processo organizado, seguro e totalmente rastreável.',
      image: '/assets/solucoes/painel-chamada-solucao.webp',
      imageLabel: 'Responsável de mãos dadas com a filha na saída da escola',
      points: [
        { title: '+ Segurança', text: 'Cada retirada é validada e registrada, garantindo rastreabilidade completa do início ao fim do processo.' },
        { title: '+ Agilidade', text: 'Menos filas, menos espera e uma experiência muito mais organizada para toda a comunidade escolar.' },
      ],
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    // ⚠️ TESTE: atribuição anônima + foto de banco genérico (placeholder).
    featured: {
      quote: 'A saída dos alunos ficou muito mais organizada e segura: cada liberação fica registrada, sem depender de comunicação manual.',
      author: 'Coordenação Escolar',
      role: 'Educação',
      org: 'Escola parceira',
      photo: '/assets/depoimentos/genericos/homem-meia-idade-preto.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Entenda a nossa ',
      titleAccent: 'solução',
      subtitle: 'Um fluxo simples para os pais, organizado para a equipe e seguro para a gestão escolar.',
      steps: [
        { icon: Smartphone, title: 'Responsável chama', text: 'Pelo app da Zênite, o responsável avisa que chegou e seleciona o aluno.' },
        { icon: KeyRound, title: 'Insere a senha', text: 'A solicitação é confirmada com senha de segurança, de forma simples e confiável.' },
        { icon: MonitorPlay, title: 'Chamada no telão', text: 'O nome do aluno entra na fila do painel instalado na portaria, no pátio ou na área de espera.' },
        { icon: DoorOpen, title: 'Aluno sai', text: 'A saída é confirmada na catraca facial, por QR Code ou pela validação da equipe.' },
        { icon: ClipboardCheck, title: 'Registro no sistema', text: 'Histórico completo de solicitação, responsável, aluno, horário e status da liberação.' },
      ],
      cta: { label: 'Ver demonstração', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'De um processo manual para uma ',
      titleAccent: 'saída sob controle',
      subtitle: 'O Painel de Chamada não muda apenas a forma de chamar o aluno. Ele muda a rotina de saída da escola.',
      beforeLabel: 'Sem o Painel de Chamada',
      afterLabel: 'Com o Painel de Chamada',
      before: [
        'Chamada por grito, rádio ou WhatsApp',
        'Pais aguardando sem previsibilidade',
        'Equipe sobrecarregada no horário de pico',
        'Filas de carros na frente da escola',
        'Pouco histórico das retiradas',
      ],
      after: [
        'Chamada organizada e visível no painel',
        'Responsável avisa pelo app e acompanha o status',
        'Equipe com fluxo definido, do chamado à liberação',
        'Saída fluida, sem tumulto no portão',
        'Histórico completo para consulta e auditoria',
      ],
      cta: { label: 'Organizar minha saída escolar', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Mais do que tecnologia, uma parceira em ',
      titleAccent: 'segurança escolar',
      subtitle: 'Há mais de 34 anos entregando segurança, controle e confiabilidade para escolas, empresas e instituições.',
      items: [
        { icon: ScanFace, title: 'Experiência em acesso', text: 'A Zênite domina o fluxo de entrada e saída com catracas, leitores faciais e sistemas integrados.' },
        { icon: Rocket, title: 'Implantação assistida', text: 'Diagnóstico, configuração, treinamento e acompanhamento até a operação rodar sozinha.' },
        { icon: Layers, title: 'Solução modular', text: 'Funciona com confirmação manual e evolui para catraca facial, QR Code e integrações avançadas.' },
        { icon: Headset, title: 'Suporte próximo', text: 'Equipe preparada para orientar a escola antes, durante e depois da implantação.' },
      ],
      cta: { label: 'Falar com a Zênite', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Solução que se integra ao GuardIA (controle de acesso) e à ConciergIA (atendimento telefônico) para uma experiência completa.',
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
      items: [
        { icon: MonitorPlay, label: 'Painel de chamada em TV, em tempo real' },
        { icon: Smartphone, label: 'App do responsável com senha de segurança' },
        { icon: LayoutGrid, label: 'Painel administrativo para a equipe' },
        { icon: ScanFace, label: 'Confirmação por catraca facial integrada' },
        { icon: QrCode, label: 'Liberação por QR Code ou validação manual' },
        { icon: Users, label: 'Chamada de irmãos agrupada' },
        { icon: Bell, label: 'Status do chamado em tempo real' },
        { icon: Clock, label: 'Histórico completo de saídas' },
        { icon: ShieldCheck, label: 'Perfis de acesso por função' },
        { icon: ClipboardCheck, label: 'Relatórios por período, turma e aluno' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Colégio New Way', logo: '/assets/clientes/colegio-new-way.webp',
          author: 'Gardênia', role: 'Coordenadora Administrativa', location: 'João Pessoa/PB',
          quote: 'A Zênite só trouxe facilidade para o nosso trabalho. A equipe visualiza as solicitações com clareza e a saída ficou muito mais organizada.',
        },
        {
          org: 'Escola parceira', logo: '/assets/brand/icone-zenite.png',
          author: 'Coordenação Escolar', role: 'Gestão escolar', location: 'Recife/PE',
          quote: 'A maior diferença foi deixar de depender de comunicação manual. Agora o processo tem começo, meio e fim.',
        },
        {
          org: 'Família Zênite', logo: '/assets/brand/icone-zenite.png',
          author: 'Responsável de aluno', role: 'Pai de aluno', location: 'João Pessoa/PB',
          quote: 'É muito mais tranquilo saber que a solicitação foi recebida e que a saída do aluno será registrada.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'Minha escola precisa ter catraca para usar?',
          a: 'Não. O Painel de Chamada pode funcionar em modo standalone, com confirmação manual pela equipe. Caso a escola tenha catraca, reconhecimento facial ou QR Code, a saída pode ser confirmada automaticamente.',
        },
        {
          q: 'O responsável precisa usar o app da Zênite?',
          a: 'Sim. A solicitação é feita pelo aplicativo, onde o responsável seleciona o aluno e confirma a chamada com senha de segurança.',
        },
        {
          q: 'Onde fica o painel de chamada?',
          a: 'O painel pode ser instalado em uma área estratégica da escola, como pátio, portaria, recepção, área de espera ou local de organização da saída.',
        },
        {
          q: 'O sistema mostra dados sensíveis na TV?',
          a: 'Não. O painel exibe apenas as informações necessárias para a operação. Dados sensíveis ficam restritos ao painel administrativo.',
        },
        {
          q: 'É possível chamar irmãos juntos?',
          a: 'Sim. O responsável pode solicitar a saída de mais de um filho, e a escola acompanha o status de cada aluno.',
        },
        {
          q: 'Como a saída é concluída?',
          a: 'Automaticamente, quando o aluno passa pela catraca facial, QR Code ou outro controle de acesso integrado. Ou manualmente, por um operador autorizado.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pelo site e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Sua escola já se preocupa com quem entra. Agora é hora de controlar quem sai.',
      text: 'Organize a saída dos alunos, reduza filas, aumente a segurança e entregue às famílias uma experiência mais tranquila todos os dias.',
      primaryCta: { label: 'Agendar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'O aluno certo. Com o responsável certo. No momento certo.',
    },
  },

  conciergia: {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Atendimento com IA · WhatsApp + Telefonia',
      badgeIcon: Headset,
      titleLead: 'Atenda 3x mais clientes com IA conversacional ',
      titleAccent: 'no WhatsApp e no telefone',
      subtitle:
        'A ConciergIA unifica WhatsApp, redes sociais e a sua central telefônica em um único painel, com inteligência artificial que atende, responde e qualifica clientes automaticamente. Reduza filas, custos operacionais e nunca mais perca uma oportunidade.',
      primaryCta: { label: 'Falar com consultor', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { value: '−40%', label: 'tempo médio de atendimento', icon: Clock },
        { count: 70, prefix: '+', suffix: '%', label: 'respostas em menos de 1 min', icon: Zap },
        { count: 3, suffix: 'x', label: 'capacidade de atendimento', icon: TrendingUp },
        { count: 98, suffix: '%', label: 'satisfação dos clientes', icon: Star },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/conciergia-atendimento-ia.webp',
      horizontalImageLabel: 'Painel da ConciergIA com atendimentos de WhatsApp e telefonia unificados',
      verticalImage: '/assets/solucoes/conciergia-atendente.webp',
      verticalImageLabel: 'Atendente com headset usando o painel da ConciergIA',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/dra-fabiola-dunda.webp', alt: 'Dra. Fabíola Dunda' },
        ],
      },
      testimonial: {
        quote: 'O ZIPY IA responde 70% das dúvidas, 24 horas por dia.',
        author: 'Diretor de Atendimento',
        role: 'Grupo médico',
        org: 'Multiespecialidades',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Sua equipe ainda se afoga em ',
      titleAccent: 'mensagens e ligações?',
      intensifier: 'Cada mensagem sem resposta é uma venda perdida, e o cliente de hoje não espera.',
      cta: { label: 'Eu quero resolver', to: paths.faleConosco },
      items: [
        'WhatsApp pessoal improvisado, sem controle nem histórico',
        'Clientes esperando horas por uma resposta simples',
        'Ligações perdidas fora do horário comercial',
        'Atendentes sobrecarregados com perguntas repetitivas',
        'Nenhuma métrica para gerenciar a operação',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine sua empresa atendendo 24/7, sem filas, sem ligações perdidas e sem aumentar a equipe.',
      title: 'Conheça a ',
      titleAccent: 'ConciergIA',
      desc: 'O concierge digital da Zênite para empresas que vivem de atendimento: WhatsApp e central telefônica em um canal corporativo escalável, com IA que atende com linguagem humanizada e faz handoff suave para o atendente humano quando necessário.',
      image: '/assets/solucoes/conciergia-equipe.webp',
      imageLabel: 'Equipe de atendimento usando o painel da ConciergIA',
      points: [
        { title: '+ Agilidade', text: 'Respostas em menos de 1 minuto e atendimento 24/7: a IA resolve as rotinas e o time foca no complexo.' },
        { title: '+ Resultados', text: 'Mais leads qualificados e visibilidade total do funil: cada conversa vira uma oportunidade rastreável.' },
      ],
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote:
        'Reduzimos em 40% o tempo médio de atendimento e aumentamos em 30% a taxa de retorno de pacientes. A automação liberou nossa equipe para focar no que realmente importa.',
      author: 'Diretora de Operações',
      role: 'Rede de clínicas',
      org: '12 unidades',
      photo: '/assets/depoimentos/genericos/mulher-adulta-branca.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Do primeiro contato à ',
      titleAccent: 'resolução',
      subtitle: 'Cliente liga ou chama, a IA atende e identifica, a conversa continua no WhatsApp e o caso é resolvido.',
      steps: [
        { icon: MessageCircle, title: 'Cliente chama', text: 'Pelo WhatsApp, redes sociais ou telefone: todos os canais caem no mesmo painel.' },
        { icon: Bot, title: 'A IA atende na hora', text: 'A ZIPY IA entende a intenção, responde dúvidas e resolve rotinas com tom humanizado.' },
        { icon: Users, title: 'Triagem inteligente', text: 'Casos complexos vão para o atendente certo, com o contexto completo da conversa.' },
        { icon: ClipboardCheck, title: 'Tudo vira métrica', text: 'Protocolos, relatórios e NPS automáticos: a operação inteira medida em tempo real.' },
      ],
      cta: { label: 'Ver demonstração', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'De caixa de entrada lotada a ',
      titleAccent: 'operação sob controle',
      subtitle: 'Resultados mensuráveis no primeiro trimestre: eficiência operacional e crescimento sem inflar custos de equipe.',
      beforeLabel: 'Sem a ConciergIA',
      afterLabel: 'Com a ConciergIA',
      before: [
        'WhatsApp improvisado e sem governança',
        'Clientes esperando na fila ou sem resposta',
        'Ligações perdidas fora do expediente',
        'Equipe presa em perguntas repetitivas',
        'Decisões no achismo, sem métricas',
      ],
      after: [
        'Canais unificados em um painel multiusuário',
        'Respostas em menos de 1 minuto, 24/7',
        'IA atende ligações e faz triagem por voz',
        '2h/dia economizadas por atendente',
        'Dashboards com KPIs em tempo real',
      ],
      cta: { label: 'Quero escalar meu atendimento', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Diferenciais competitivos',
      title: 'Por que empresas escolhem a ',
      titleAccent: 'ConciergIA',
      subtitle: 'Uma plataforma de atendimento profissional, com suporte 100% brasileiro e foco em resultados mensuráveis, não em features sem uso.',
      items: [
        { icon: Layers, title: 'Plataforma enterprise', text: 'Solução profissional completa, não um WhatsApp Web improvisado.' },
        { icon: Bot, title: 'ZIPY IA integrada', text: 'Automação inteligente que aprende com o seu negócio e escala atendimento sem ruído.' },
        { icon: Headset, title: 'Suporte brasileiro', text: 'Time da Zênite para implementação, treinamento e acompanhamento contínuo.' },
        { icon: ShieldCheck, title: 'Segurança e LGPD', text: '100% compatível com a LGPD, com criptografia ponta-a-ponta e logs de auditoria.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Recursos profissionais para quem leva atendimento a sério: filas, protocolos, métricas, pesquisas de satisfação e governança, em um único painel multiusuário.',
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
      items: [
        { icon: MessageCircle, label: 'Atendimentos ilimitados e multiusuário' },
        { icon: Bot, label: 'ZIPY IA: chatbots que entendem e qualificam' },
        { icon: PhoneCall, label: 'Central telefônica integrada com IA de voz' },
        { icon: Layers, label: 'Todos os canais em um único painel' },
        { icon: Users, label: 'Departamentos e filas com distribuição automática' },
        { icon: ClipboardCheck, label: 'Protocolo único e rastreabilidade' },
        { icon: Clock, label: 'Mensagens programadas e controle de horários' },
        { icon: Star, label: 'Pesquisa NPS automática' },
        { icon: TrendingUp, label: 'Relatórios e dashboards em tempo real' },
        { icon: ShieldCheck, label: 'LGPD, criptografia e logs de auditoria' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Clínica Top', logo: '/assets/clientes/clinica-top.webp',
          author: 'Equipe de Recepção', role: 'Atendimento', location: 'Recife/PE',
          quote: 'Centralizamos todo o atendimento no WhatsApp e a diferença foi imediata: menos ligações perdidas e pacientes muito mais satisfeitos.',
        },
        {
          org: 'Assessoria Contábil', logo: '/assets/clientes/assessoria.webp',
          author: 'Equipe de Atendimento', role: 'Contabilidade', location: 'João Pessoa/PB',
          quote: 'Atendimento e telefonia funcionando juntos mudaram nossa rotina. Hoje respondemos os clientes muito mais rápido.',
        },
        {
          org: 'Guaraves', logo: '/assets/clientes/guaraves.webp',
          author: 'Coordenação', role: 'Operações', location: 'Guarabira/PB',
          quote: 'Com a telefonia em nuvem integramos várias unidades em um só número. Ganhamos organização e reduzimos custos.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'Como a plataforma se integra ao meu CRM ou ERP?',
          a: 'A ConciergIA oferece integrações estratégicas com CRM, ERP, cobrança e agendamento, sem retrabalho e sem planilha. Cada conversa vira uma oportunidade rastreável no seu funil.',
        },
        {
          q: 'Qual o impacto real no tempo de atendimento?',
          a: 'Empresas que adotam a ConciergIA reduzem em até 40% o tempo médio de atendimento, com 70% mais respostas em menos de 1 minuto e economia de até 2h por dia por atendente.',
        },
        {
          q: 'Como funciona a IA ZIPY?',
          a: 'A ZIPY IA é um modelo de linguagem treinado no seu negócio: agenda, qualifica leads, responde dúvidas com tom humanizado e transfere para um humano quando necessário.',
        },
        {
          q: 'Qual suporte é oferecido para a equipe?',
          a: 'Suporte 100% brasileiro e especializado: o time da Zênite cuida da implementação, do treinamento e do acompanhamento contínuo da sua operação.',
        },
        {
          q: 'Como a plataforma ajuda na auditoria e compliance?',
          a: 'Cada atendimento gera protocolo único e rastreável, com logs de auditoria, controle de acesso granular e conformidade total com a LGPD.',
        },
        {
          q: 'Posso escalar a operação sem aumentar custos proporcionalmente?',
          a: 'Sim. A IA absorve as rotinas e a sua equipe foca no que precisa de atenção humana. Empresas atendem 3x mais clientes sem aumentar o time na mesma proporção.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pelo site e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Atenda mais clientes em menos tempo com IA',
      text: 'Cada mensagem sem resposta é uma venda perdida. Fale com um consultor da Zênite e descubra como a ConciergIA pode unificar seu WhatsApp e telefonia com IA, em poucos dias, sem dor de cabeça.',
      primaryCta: { label: 'Falar com consultor', to: paths.faleConosco },
      secondaryCta: { label: 'Falar agora no WhatsApp', href: contato.whatsapp },
      tagline: 'Demonstração personalizada em até 24h · Implementação assistida · Sem fidelidade',
    },
  },

  pabx: {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'ConciergIA · PABX em Nuvem',
      badgeIcon: PhoneCall,
      titleLead: 'Sua central telefônica 100% em nuvem, ',
      titleAccent: 'profissional e até 60% mais barata',
      subtitle:
        'PABX virtual com ramais ilimitados, URA inteligente, gravação de chamadas e portabilidade dos seus números atuais. Sem hardware, sem manutenção, com aplicativo para celular e computador.',
      primaryCta: { label: 'Falar com consultor', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { value: '−60%', label: 'custo com telefonia tradicional', icon: TrendingDown },
        { count: 100, suffix: '%', label: 'ligações gravadas e auditáveis', icon: Voicemail },
        { value: '5 min', label: 'para criar um novo ramal', icon: Zap },
        { value: '24/7', label: 'alta disponibilidade em nuvem', icon: Cloud },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/pabx-central.webp',
      horizontalImageLabel: 'PABX em Nuvem da Zênite com ramais, URA e aplicativo softphone',
      verticalImage: '/assets/solucoes/pabx-atendente-vertical.webp',
      verticalImageLabel: 'Colaboradora atendendo ligações com headset pelo PABX em Nuvem',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'há mais de 34 anos em telecom',
        logos: [
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/francisco.webp', alt: 'Francisco' },
        ],
      },
      testimonial: {
        quote: 'A telefonia em nuvem deu à clínica uma cara profissional.',
        author: 'Clínica do Coração',
        role: 'Saúde',
        org: 'PABX em Nuvem',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Sua telefonia ainda te ',
      titleAccent: 'prende ao passado?',
      intensifier:
        'Central física cara, contas imprevisíveis e clientes ouvindo tom de ocupado: cada ligação perdida é receita indo embora.',
      cta: { label: 'Eu quero resolver', to: paths.faleConosco },
      items: [
        'Central física cara, com manutenção e equipe técnica dedicada',
        'Conta telefônica imprevisível e cheia de surpresas',
        'Ligações perdidas e clientes no tom de ocupado',
        'Números presos a um endereço, sem home office',
        'Nenhum relatório de chamadas para gerenciar o time',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine sua telefonia inteira na nuvem: profissional, escalável e até 60% mais barata.',
      title: 'Conheça o ',
      titleAccent: 'PABX em Nuvem',
      desc: 'A central telefônica da Zênite que roda 100% em nuvem: ramais ilimitados, URA inteligente, gravação de chamadas e os seus números de sempre. Recursos que antes exigiam servidor caro, ativados em poucos cliques.',
      image: '/assets/solucoes/pabx-equipe.webp',
      imageLabel: 'Equipe atendendo ligações pelo PABX em Nuvem',
      points: [
        { title: '+ Economia', text: 'Até 60% de redução no custo com telefonia tradicional, com tarifas fixas e sem surpresas.' },
        { title: '+ Liberdade', text: 'Atenda pelo celular ou computador, em qualquer cidade, mantendo o número da empresa.' },
      ],
      cta: { label: 'Falar com consultor', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote: 'Com o PABX em nuvem integramos várias unidades em um só número. Ganhamos organização e reduzimos custos de telefonia.',
      author: 'Coordenação de Operações',
      role: 'Indústria',
      org: 'Guaraves',
      photo: '/assets/depoimentos/genericos/homem-meia-idade-branco.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Migração para a nuvem ',
      titleAccent: 'sem dor de cabeça',
      subtitle: 'A equipe Zênite cuida de portabilidade, configuração de URA e treinamento. Você foca no que importa: atender melhor.',
      steps: [
        { icon: Search, title: 'Diagnóstico telefônico', text: 'Mapeamos seus números, ramais e fluxos atuais para um plano de migração sem interrupção.' },
        { icon: PhoneCall, title: 'Portabilidade dos números', text: 'Você mantém os números atuais. A portabilidade é feita pela Zênite, sem dor de cabeça.' },
        { icon: LayoutGrid, title: 'URA e ramais configurados', text: 'Desenhamos URAs, filas, horários e regras de transbordo conforme a sua operação.' },
        { icon: Rocket, title: 'Treinamento e go-live', text: 'Equipe treinada em 1 hora e suporte dedicado nos primeiros dias para garantir a adoção.' },
      ],
      cta: { label: 'Quero migrar sem parar a operação', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'Da central física à ',
      titleAccent: 'telefonia sem limites',
      subtitle: 'Do escritório com 5 ramais ao call center com centenas de operadores: escala sob demanda, pagando só pelo que usa.',
      beforeLabel: 'Sem o PABX em Nuvem',
      afterLabel: 'Com o PABX em Nuvem',
      before: [
        'Central física com manutenção cara',
        'Conta telefônica imprevisível',
        'Ramais presos ao endereço da empresa',
        'Ligações sem gravação nem histórico',
        'Sem visibilidade do desempenho do time',
      ],
      after: [
        '100% em nuvem, sem servidor e sem manutenção',
        'Até 60% de economia, com tarifas fixas',
        'Ramais no celular e no computador, em qualquer cidade',
        '100% das ligações gravadas e auditáveis',
        'Dashboards de chamadas em tempo real',
      ],
      cta: { label: 'Quero modernizar minha telefonia', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Infraestrutura própria: ',
      titleAccent: 'não somos revenda',
      subtitle: 'Mais de 34 anos em telecom, 2.800+ clientes atendidos e infraestrutura redundante no Brasil.',
      items: [
        { icon: Cloud, title: 'Provedor próprio', text: 'Infraestrutura redundante no Brasil, com alta disponibilidade 24/7.' },
        { icon: MessageCircle, title: 'Omnichannel via ConciergIA', text: 'Integração com WhatsApp e CRMs para um atendimento completo.' },
        { icon: ClipboardCheck, title: 'Tarifação detalhada', text: 'Custos por ramal, departamento e centro de custo, com controle total.' },
        { icon: Headset, title: 'Suporte humano', text: 'Atendimento em horário comercial e plantão 24/7 para emergências.' },
      ],
      cta: { label: 'Falar com a Zênite', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Recursos profissionais que antes exigiam servidor caro e equipe técnica dedicada, agora ativados em poucos cliques, na nuvem.',
      cta: { label: 'Quero uma proposta', to: paths.faleConosco },
      items: [
        { icon: Cloud, label: '100% em nuvem, sem servidor físico' },
        { icon: PhoneCall, label: 'Ramais ilimitados com discagem interna gratuita' },
        { icon: Headset, label: 'URA inteligente com filas e roteamento' },
        { icon: Voicemail, label: 'Gravação de chamadas e correio de voz' },
        { icon: TrendingUp, label: 'Relatórios e dashboards em tempo real' },
        { icon: Globe, label: 'DDR e DID nacional em qualquer DDD' },
        { icon: Smartphone, label: 'Softphone para iOS, Android, Windows e Mac' },
        { icon: UserCheck, label: 'Portabilidade dos seus números atuais' },
        { icon: MessageCircle, label: 'Integração com WhatsApp e CRMs' },
        { icon: ShieldCheck, label: 'LGPD com cláusula de proteção de dados' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Guaraves', logo: '/assets/clientes/guaraves.webp',
          author: 'Coordenação', role: 'Operações', location: 'Guarabira/PB',
          quote: 'Com o PABX em nuvem integramos várias unidades em um só número. Ganhamos organização e reduzimos custos de telefonia.',
        },
        {
          org: 'Clínica do Coração', logo: '/assets/brand/icone-zenite.png',
          author: 'Equipe da Clínica', role: 'Saúde', location: 'João Pessoa/PB',
          quote: 'A telefonia em nuvem deu à clínica uma cara profissional. Nunca mais perdemos uma chamada e o suporte da Zênite é sempre rápido.',
        },
        {
          org: 'Assessoria Contábil', logo: '/assets/clientes/assessoria.webp',
          author: 'Equipe de Atendimento', role: 'Contabilidade', location: 'João Pessoa/PB',
          quote: 'Atendimento e telefonia funcionando juntos mudaram nossa rotina. Hoje respondemos os clientes muito mais rápido.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'O que é um PABX em nuvem?',
          a: 'É a sua central telefônica rodando na internet, sem servidor físico: ramais, URA, gravação e relatórios ficam na nuvem, e você atende pelo celular, computador ou telefone IP.',
        },
        {
          q: 'Posso manter meus números atuais?',
          a: 'Sim. A portabilidade é feita pela equipe da Zênite, sem interrupção. Você mantém os números que os seus clientes já conhecem.',
        },
        {
          q: 'Funciona com home office e equipes em outras cidades?',
          a: 'Perfeitamente. Cada colaborador atende pelo aplicativo no celular ou no computador, mantendo o número da empresa em qualquer cidade, com discagem interna gratuita.',
        },
        {
          q: 'Quanto custa um PABX em nuvem?',
          a: 'Você paga só pelo que usa, com tarifas fixas e tarifação detalhada por ramal, departamento e centro de custo. Na média, a economia chega a 60% em relação à telefonia tradicional.',
        },
        {
          q: 'Quanto tempo leva a implantação?',
          a: 'Um novo ramal fica pronto em 5 minutos. A migração completa (diagnóstico, portabilidade, URA e treinamento) é conduzida pela Zênite em poucos dias, sem parar a sua operação.',
        },
        {
          q: 'As ligações ficam gravadas?',
          a: 'Sim. 100% das ligações são gravadas e auditáveis, com armazenamento seguro e busca por número, data ou ramal.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pelo site e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Pronto para reduzir custos e modernizar sua telefonia?',
      text: 'Fale com um especialista da Zênite Tech e receba uma proposta personalizada para o PABX em nuvem da sua empresa, em até 24h.',
      primaryCta: { label: 'Quero uma proposta', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Migre em poucos dias · Conformidade LGPD · Cláusula de proteção de dados',
    },
  },

  escolas: {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Reconhecimento facial para escolas',
      badgeIcon: GraduationCap,
      titleLead: 'A tranquilidade que sua escola merece ',
      titleAccent: 'começa na portaria',
      subtitle:
        'Reconhecimento facial em 0,3s, notificação instantânea para os pais e zero filas. Segurança que funciona sozinha, sem obras e sem parar aulas.',
      primaryCta: { label: 'Agendar visita gratuita', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { count: 52, prefix: '+', label: 'escolas protegidas', icon: GraduationCap },
        { count: 15, suffix: ' mil', label: 'alunos em segurança', icon: Users },
        { count: 27, suffix: '%', label: 'menos custos operacionais', icon: TrendingDown },
        { count: 5, label: 'dias para implantar', icon: Rocket },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      video: {
        youtubeId: 'jaawhSB8ahA',
        poster: '/assets/depoimentos/new-way-controle-acesso.webp',
        label: 'Depoimento · Colégio New Way',
      },
      verticalImage: '/assets/solucoes/escolas-painel-chamada.webp',
      verticalImageLabel: 'Painel de chamada escolar exibindo o aluno chamado na saída da escola',
      verticalImagePos: '43% center',
      metric: {
        count: 52,
        prefix: '+',
        label: 'escolas protegidas',
        sub: 'como GGE, INA, ISO e New Way',
        logos: [
          { src: '/assets/clientes/colegio-gge.webp', alt: 'Colégio GGE' },
          { src: '/assets/clientes/colegio-ina.webp', alt: 'Colégio INA' },
          { src: '/assets/clientes/colegio-iso.webp', alt: 'Colégio ISO' },
          { src: '/assets/clientes/colegio-new-way.webp', alt: 'Colégio New Way' },
        ],
      },
      testimonial: {
        quote: 'A implantação foi surpreendentemente rápida. Os pais adoraram!',
        author: 'Leonardo Luna',
        role: 'Diretor Pedagógico',
        org: 'Escola parceira',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'Isso acontece na sua escola?',
      title: 'Enquanto você lê isso, a portaria pode estar ',
      titleAccent: 'falhando',
      intensifier:
        'Escolas que dependem de controle manual estão vulneráveis todos os dias, e cada manhã sem controle é uma brecha aberta.',
      cta: { label: 'Veja como resolver isso agora', to: paths.faleConosco },
      items: [
        'Filas que atrasam o aprendizado: minutos perdidos toda manhã viram horas de aula no ano',
        'Pessoas estranhas entram sem controle: a portaria manual depende da memória humana',
        'Pais no escuro, sem saber se o filho chegou ou já saiu; a angústia dura o dia inteiro',
        'Gestão às cegas: planilhas, cadernos e retrabalho, sem informação confiável para decidir',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine a portaria funcionando sozinha, e cada pai sabendo, na hora, que o filho chegou bem.',
      title: 'GuardIA para ',
      titleAccent: 'Escolas',
      desc: 'Segurança inteligente com gestão sem esforço: da portaria ao relatório, controle total com inteligência artificial. A IA identifica cada aluno em 0,3 segundo, mesmo com óculos, boné ou mudança de visual.',
      image: '/assets/solucoes/escolas-pai-filha.webp',
      imageLabel: 'Pai recebendo a filha de braços abertos na saída da escola',
      imagePos: '58% center',
      points: [
        { title: '+ Proteção', text: 'Portaria blindada: só entra quem está autorizado, com alertas automáticos para desconhecidos.' },
        { title: '+ Tranquilidade', text: '"Seu filho chegou às 7:12." Os pais recebem no WhatsApp ou SMS, instantaneamente.' },
      ],
      cta: { label: 'Agendar visita gratuita', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    // ⚠️ TESTE: atribuição anônima + foto de banco genérico (placeholder).
    featured: {
      quote: 'Hoje a portaria é tranquila e segura: sabemos quem está na escola a qualquer momento, e as famílias acompanham tudo em tempo real.',
      author: 'Coordenação Administrativa',
      role: 'Educação',
      org: 'Instituição de ensino',
      photo: '/assets/depoimentos/genericos/mulher-meia-idade-preta.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Da instalação ao funcionamento em ',
      titleAccent: '5 dias',
      subtitle: 'Passos simples. Sem obras. Sem complicação.',
      steps: [
        { icon: UserPlus, title: 'Cadastro em minutos', text: 'A escola registra alunos e responsáveis com uma simples foto. Sem formulários, sem burocracia.' },
        { icon: ScanFace, title: 'Entrada em 0,3 segundo', text: 'O aluno chega, olha para a câmera e entra. Sem carteirinha, sem fila, sem atrito.' },
        { icon: Bell, title: 'Pais informados na hora', text: '"Seu filho chegou às 7:12." Os pais recebem no WhatsApp ou SMS, instantaneamente.' },
        { icon: TrendingUp, title: 'Gestão no painel', text: 'Frequência, horários de pico e relatórios prontos: tudo registrado automaticamente no dashboard.' },
      ],
      cta: { label: 'Quero ver na minha escola', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'O que muda com o GuardIA na ',
      titleAccent: 'sua escola',
      subtitle: 'Do gestor ao porteiro, todos sentem a diferença desde o primeiro dia.',
      beforeLabel: 'Sem o GuardIA',
      afterLabel: 'Com o GuardIA',
      before: [
        'Filas na portaria toda manhã',
        'Portaria dependendo da memória do porteiro',
        'Pais sem saber se o filho chegou',
        'Chamada manual tomando tempo de aula',
        'Planilhas e cadernos sem dados confiáveis',
      ],
      after: [
        'Entrada em 0,3 segundo, sem atrito',
        'Alertas automáticos para pessoas não cadastradas',
        '"Seu filho chegou às 7:12" direto no WhatsApp',
        'Chamada automática e relatórios de presença',
        'Dashboard com frequência e relatórios prontos',
      ],
      cta: { label: 'Quero essa tranquilidade', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Implantação sem complicação, ',
      titleAccent: 'resultado imediato',
      subtitle: 'Há mais de 34 anos entregando segurança e tecnologia, recomendada por 52+ gestores escolares.',
      items: [
        { icon: Rocket, title: 'Sem obras, sem dor de cabeça', text: 'Instalação silenciosa que aproveita câmeras e catracas que a escola já tem. As aulas não param.' },
        { icon: Clock, title: 'Funcionando em 5 dias', text: 'Da assinatura ao primeiro aluno passando: menos de uma semana, com instalação, cadastro e treinamento.' },
        { icon: ShieldCheck, title: '100% em conformidade com a LGPD', text: 'Criptografia de ponta a ponta. Os dados são da escola e podem ser excluídos a qualquer momento.' },
        { icon: Layers, title: 'Conecta com o que você já usa', text: 'Integração nativa com os principais ERPs escolares. Nossa equipe faz tudo, sem custo extra.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'GuardIA Escolas + Fila Inteligente: segurança na portaria e atendimento organizado na secretaria e recepção, tudo integrado em uma só plataforma.',
      cta: { label: 'Agendar visita gratuita', to: paths.faleConosco },
      items: [
        { icon: ScanFace, label: 'Reconhecimento facial em 0,3 segundo' },
        { icon: ShieldCheck, label: 'Portaria blindada com alertas automáticos' },
        { icon: Bell, label: 'Notificação aos pais via WhatsApp ou SMS' },
        { icon: TrendingUp, label: 'Dashboard de frequência e relatórios prontos' },
        { icon: Cctv, label: 'Usa as câmeras que a escola já tem' },
        { icon: LayoutGrid, label: 'Todas as unidades num só painel' },
        { icon: ClipboardCheck, label: 'Fila Inteligente com senhas por tipo de demanda' },
        { icon: MonitorPlay, label: 'Painel de chamada digital com voz' },
        { icon: Users, label: 'Zero aglomeração na secretaria e na portaria' },
        { icon: Layers, label: 'Integração com os principais ERPs escolares' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'não volta atrás',
      items: [
        {
          org: 'Colégio INA', logo: '/assets/clientes/colegio-ina.webp',
          author: 'Joseli Antônio', role: 'Coordenadora Administrativa', location: 'João Pessoa/PB',
          quote: 'A tranquilidade que temos agora é impagável. Sabemos exatamente quem entra e sai da escola, e os pais recebem tudo em tempo real.',
        },
        {
          org: 'Colégio New Way', logo: '/assets/clientes/colegio-new-way.webp',
          author: 'Gardênia', role: 'Coordenadora Administrativa', location: 'João Pessoa/PB',
          quote: 'A segurança da nossa escola mudou de patamar. Hoje sabemos exatamente quem entra e sai, em tempo real, e sem burocracia para as famílias.',
        },
        {
          org: 'Rede de ensino parceira', logo: '/assets/brand/icone-zenite.png',
          author: 'Alex Braga', role: 'Gestor Financeiro', location: 'Recife/PE',
          quote: 'A redução de custos operacionais superou nossas expectativas. O sistema se paga em poucos meses com a economia gerada.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas frequentes sobre o ',
      titleAccent: 'GuardIA Escolas',
      items: [
        {
          q: 'Precisa fazer obras na escola para instalar o GuardIA?',
          a: 'Não. A instalação é silenciosa e aproveita as câmeras e catracas que a escola já tem. As aulas não param e tudo fica pronto em até 5 dias úteis.',
        },
        {
          q: 'Como funciona o reconhecimento facial do GuardIA?',
          a: 'A escola cadastra alunos e responsáveis com uma simples foto. Na entrada, a IA identifica cada pessoa em 0,3 segundo, mesmo com óculos, boné ou mudança de visual, e libera a passagem automaticamente.',
        },
        {
          q: 'Os dados dos alunos estão seguros com o GuardIA?',
          a: 'Sim. Criptografia de ponta a ponta e 100% de conformidade com a LGPD. Os dados pertencem à escola e podem ser excluídos a qualquer momento.',
        },
        {
          q: 'Os pais precisam baixar algum app para usar o GuardIA?',
          a: 'Não. As notificações de entrada e saída chegam por WhatsApp ou SMS, sem app para baixar e sem cadastro complicado.',
        },
        {
          q: 'O GuardIA integra com o sistema que a escola já usa?',
          a: 'Sim. Integração nativa com os principais ERPs escolares. Nossa equipe faz toda a configuração, sem custo extra.',
        },
        {
          q: 'Quanto custa o GuardIA da Zênite Tech?',
          a: 'O investimento varia com o tamanho da escola e a estrutura existente. Com redução média de 27% nos custos operacionais, o sistema se paga em poucos meses. Agende uma visita gratuita e receba uma proposta personalizada.',
        },
        {
          q: 'Como começar com a Zênite Tech e o GuardIA?',
          a: 'Basta agendar uma visita gratuita pelo WhatsApp. Um especialista vai até a escola, avalia a estrutura e apresenta uma proposta personalizada. Em 5 dias, o sistema estará funcionando.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página de Escolas e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Sua escola merece essa tranquilidade',
      text: 'Em 5 dias sua portaria vai funcionar sozinha. Agende uma visita gratuita e veja o GuardIA ao vivo na sua escola.',
      primaryCta: { label: 'Agendar visita gratuita', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Sem compromisso • Instalação em até 5 dias • Suporte dedicado',
    },
  },

  'whatsapp-com-ia': {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'ConciergIA · WhatsApp com IA',
      badgeIcon: MessageCircle,
      titleLead: 'Atenda 3x mais clientes no WhatsApp com ',
      titleAccent: 'IA conversacional',
      subtitle:
        'A ZIPY IA conversa, qualifica, agenda e vende pelo WhatsApp 24 horas por dia, com a API oficial Meta. Múltiplos atendentes e departamentos, tudo em um único número.',
      primaryCta: { label: 'Testar a IA agora', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { value: '−40%', label: 'tempo médio de resposta', icon: TrendingDown },
        { count: 70, prefix: '+', suffix: '%', label: 'respostas em menos de 1 min', icon: Zap },
        { count: 3, suffix: 'x', label: 'capacidade de atendimento', icon: TrendingUp },
        { value: '24/7', label: 'disponibilidade real', icon: Clock },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      // Vídeo em formato vertical → ocupa o slot vertical (col. 3) do grid.
      video: {
        youtubeId: 'bBnqHcicm-E',
        poster: '/assets/depoimentos/whatsapp-multiatendimento-video-vertical.webp',
        label: 'WhatsApp Multiatendimento com IA na prática',
        orientation: 'vertical',
      },
      horizontalImage: '/assets/solucoes/whatsapp-ia-atendimento.webp',
      horizontalImageLabel: 'Smartphone exibindo conversa com a ZIPY IA no WhatsApp',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/dra-fabiola-dunda.webp', alt: 'Dra. Fabíola Dunda' },
        ],
      },
      testimonial: {
        quote: 'Atendimento e telefonia juntos mudaram nossa rotina.',
        author: 'Equipe de Atendimento',
        role: 'Contabilidade',
        org: 'Assessoria Contábil',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Quantas vendas você perde ',
      titleAccent: 'no WhatsApp?',
      intensifier:
        'Cada mensagem sem resposta é uma venda perdida, e o cliente de hoje não espera mais do que alguns minutos.',
      cta: { label: 'Eu quero resolver', to: paths.faleConosco },
      items: [
        'WhatsApp pessoal improvisado, sem controle nem histórico',
        'Clientes esperando horas por uma resposta simples',
        'Mensagens perdidas fora do horário comercial',
        'Atendentes sobrecarregados com perguntas repetitivas',
        'Automações "piratas" com risco real de banimento do número',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine seu WhatsApp vendendo 24/7, sem filas, sem mensagens perdidas e sem aumentar a equipe.',
      title: 'WhatsApp com ',
      titleAccent: 'IA da Zênite',
      desc: 'Mais que um chatbot: a ZIPY IA entende contexto e intenção, mantém o tom da sua marca e resolve o que antes só humano resolvia, nativa no WhatsApp oficial da sua empresa.',
      image: '/assets/solucoes/conciergia-atendimento-ia.webp',
      imageLabel: 'Painel do WhatsApp multiatendimento da Zênite com a ZIPY IA',
      points: [
        { title: '+ Vendas', text: 'A IA qualifica leads, agenda, envia boletos e recupera carrinhos: nenhuma oportunidade escapa.' },
        { title: '+ Escala', text: '3x mais capacidade de atendimento, com vários atendentes em um único número oficial.' },
      ],
      cta: { label: 'Testar a IA agora', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote: 'Centralizamos todo o atendimento no WhatsApp e a diferença foi imediata: menos ligações perdidas e pacientes muito mais satisfeitos.',
      author: 'Equipe Clínica Top',
      role: 'Saúde · WhatsApp com IA',
      org: 'Clínica Top',
      photo: '/assets/depoimentos/genericos/mulher-jovem-preta.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Da ativação ao primeiro cliente ',
      titleAccent: 'atendido pela IA',
      subtitle: 'Um processo guiado pela equipe Zênite: você não precisa entender de tecnologia para colocar a IA para vender.',
      steps: [
        { icon: Globe, title: 'Conexão com a API Meta', text: 'Ativamos seu número na WhatsApp Business API oficial, com selo verde e sem risco de banimento.' },
        { icon: Bot, title: 'Treinamento da IA', text: 'A ZIPY IA é alimentada com seu site, catálogo, FAQs e regras de negócio para falar como a sua marca.' },
        { icon: Layers, title: 'Construção dos fluxos', text: 'Modelamos jornadas de venda, suporte, agendamento e cobrança, com transferência inteligente para humanos.' },
        { icon: Rocket, title: 'Go-live e otimização', text: 'Monitoramos as primeiras semanas e refinamos as respostas com base em conversas reais.' },
      ],
      cta: { label: 'Quero ativar minha IA', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'Do atendimento manual à ',
      titleAccent: 'máquina de vendas',
      subtitle: 'Já implantado em e-commerces, clínicas, condomínios e prestadores de serviço por todo o Brasil.',
      beforeLabel: 'Sem o WhatsApp com IA',
      afterLabel: 'Com o WhatsApp com IA',
      before: [
        'Chatbot travado que irrita o cliente',
        'Uma pessoa por vez respondendo no celular',
        'Leads esfriando à espera de resposta',
        'Sem histórico nem métricas das conversas',
        'Automações não oficiais, com risco de banimento',
      ],
      after: [
        'IA que entende contexto e fala como a sua marca',
        'Múltiplos atendentes no mesmo número oficial',
        'Resposta em menos de 1 minuto, 24/7',
        'TMA, NPS e taxa de resolução em tempo real',
        'API oficial Meta, homologada e em dia com a LGPD',
      ],
      cta: { label: 'Quero atender 3x mais', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Tecnologia própria + ',
      titleAccent: '34 anos de experiência',
      subtitle: 'Não somos revenda de chatbot estrangeiro: a plataforma é desenvolvida e suportada pela própria Zênite.',
      items: [
        { icon: PhoneCall, title: 'Omnichannel de verdade', text: 'Integração nativa com a central telefônica: WhatsApp e voz no mesmo painel de atendimento.' },
        { icon: Bot, title: 'IA em português BR', text: 'A ZIPY é treinada para o português brasileiro: entende gírias regionais e o jeito do seu cliente.' },
        { icon: Users, title: 'Humano quando importa', text: 'Transferência inteligente para o atendente certo, com o contexto completo da conversa.' },
        { icon: Layers, title: 'Conecta com o que você usa', text: 'CRMs, ERPs, planilhas e agendas (Google e Outlook): nossa equipe faz a integração.' },
      ],
      cta: { label: 'Falar com um consultor', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Do número oficial verificado ao painel de métricas: tudo incluso, com implantação guiada em até 7 dias.',
      cta: { label: 'Testar a IA agora', to: paths.faleConosco },
      items: [
        { icon: Bot, label: 'IA conversacional ZIPY que aprende com o seu negócio' },
        { icon: Clock, label: 'Atendimento automático 24/7, inclusive feriados' },
        { icon: Users, label: 'Múltiplos atendentes em um único número' },
        { icon: LayoutGrid, label: 'Painel multiusuário com filas por departamento' },
        { icon: Zap, label: 'Fluxos de qualificação, agendamento e cobrança' },
        { icon: TrendingUp, label: 'Métricas em tempo real: TMA, TME, NPS e resolução' },
        { icon: ShieldCheck, label: 'API oficial Meta, zero risco de banimento' },
        { icon: MessageCircle, label: 'Selo verde de empresa verificada' },
        { icon: ClipboardCheck, label: 'Integração com CRMs, ERPs e agendas' },
        { icon: KeyRound, label: 'LGPD: criptografia e controle de acesso' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Clínica Top', logo: '/assets/clientes/clinica-top.webp',
          author: 'Equipe Clínica Top', role: 'Saúde', location: 'João Pessoa/PB',
          quote: 'Centralizamos todo o atendimento no WhatsApp e a diferença foi imediata: menos ligações perdidas e pacientes muito mais satisfeitos.',
        },
        {
          org: 'Assessoria Contábil', logo: '/assets/clientes/assessoria.webp',
          author: 'Equipe de Atendimento', role: 'Contabilidade', location: 'João Pessoa/PB',
          quote: 'Atendimento e telefonia funcionando juntos mudaram nossa rotina. Hoje respondemos os clientes muito mais rápido.',
        },
        {
          org: 'Roberto Peixoto Advocacia', logo: '/assets/brand/icone-zenite.png',
          author: 'Roberto Peixoto', role: 'Advocacia', location: 'João Pessoa/PB',
          quote: 'Organizamos o WhatsApp e a telefonia do escritório em um só lugar. O atendimento ficou profissional do primeiro contato ao retorno.',
        },
      ],
    },

    // 11 — Perguntas frequentes (respostas oficiais do site)
    faq: {
      title: 'Perguntas comuns sobre o ',
      titleAccent: 'WhatsApp com IA',
      items: [
        {
          q: 'Funciona com o número de WhatsApp que já uso?',
          a: 'Sim. Migramos o seu número atual para a WhatsApp Business API oficial (com possibilidade de obter o selo verde de empresa verificada), sem perder histórico nem contatos.',
        },
        {
          q: 'A IA realmente substitui um atendente humano?',
          a: 'A ZIPY IA resolve sozinha grande parte das dúvidas repetitivas (FAQ, status de pedido, agendamentos, horários, preços) e transfere para um humano quando o caso exige negociação ou empatia. É um time híbrido: IA + pessoas.',
        },
        {
          q: 'Tem risco do meu número ser banido pelo WhatsApp?',
          a: 'Não. Trabalhamos exclusivamente com a API oficial da Meta. Esqueça automações "piratas" (não oficiais) que costumam ser banidas. Nossa solução é homologada e segura.',
        },
        {
          q: 'Quantos atendentes podem usar o mesmo número?',
          a: 'Quantos forem necessários. Cada atendente tem login próprio, vê apenas as conversas atribuídas a ele (ou ao seu departamento) e o supervisor acompanha tudo em tempo real.',
        },
        {
          q: 'Quanto tempo leva para a IA estar pronta?',
          a: 'Operações simples vão ao ar em 7 dias. Para empresas com muitos produtos, integrações e fluxos complexos, a implantação completa leva de 2 a 4 semanas.',
        },
        {
          q: 'É compatível com a LGPD?',
          a: 'Sim. Todas as conversas são armazenadas em servidores seguros, com criptografia, controle de acesso e contratos com cláusula de proteção de dados. A Zênite atua como operadora dos dados sob a LGPD.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página de WhatsApp com IA e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Coloque a IA para vender no seu WhatsApp',
      text: 'Cada mensagem sem resposta é uma venda perdida. Fale agora com um consultor da Zênite e receba uma demonstração personalizada da ZIPY IA, em até 24h.',
      primaryCta: { label: 'Testar a IA agora', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Implantação em 7 dias · Sem fidelidade · Suporte humano dedicado',
    },
  },

  'camaras-frias': {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'GuardIA · Monitoramento IoT',
      badgeIcon: Snowflake,
      titleLead: 'Suas câmaras frias monitoradas 24/7, ',
      titleAccent: 'sem sustos e sem perdas',
      subtitle:
        'Sensores inteligentes medem a temperatura o tempo todo e avisam no seu celular ao primeiro sinal de problema. Proteja o estoque, garanta a conformidade e esqueça a prancheta.',
      primaryCta: { label: 'Proteger meu estoque', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { value: '24/7', label: 'monitoramento contínuo', icon: Thermometer },
        { value: '< 1 min', label: 'para o alerta chegar', icon: Bell },
        { count: 100, suffix: '%', label: 'das leituras registradas', icon: ClipboardCheck },
        { count: 0, label: 'planilhas preenchidas à mão', icon: Smartphone },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/camaras-frias-horizontal.webp',
      horizontalImageLabel: 'Operador conferindo o estoque em câmara fria com sensor de temperatura da Zênite na parede',
      // Mantém o sensor Zênite (borda esquerda da foto) visível no corte ~4:3 do desktop.
      horizontalImagePos: '20% center',
      verticalImage: '/assets/solucoes/camaras-frias-vertical.webp',
      verticalImageLabel: 'Gestor acompanhando a temperatura de cada câmara fria pelo aplicativo da Zênite',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/dra-fabiola-dunda.webp', alt: 'Dra. Fabíola Dunda' },
        ],
      },
      testimonial: {
        quote: 'Sabemos a temperatura de cada câmara sem sair da sala.',
        author: 'Coordenação',
        role: 'Operações',
        org: 'Guaraves',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Quanto custa uma câmara fria ',
      titleAccent: 'sem vigilância?',
      intensifier:
        'Uma única falha de refrigeração pode custar o estoque inteiro, e ela nunca avisa a hora em que vai acontecer.',
      cta: { label: 'Eu quero resolver', to: paths.faleConosco },
      items: [
        'Temperatura conferida de hora em hora, na base do caderno e da caneta',
        'Ninguém sabe o que acontece com as câmaras de madrugada e no fim de semana',
        'Porta mal fechada ou defeito silencioso descoberto só quando o produto já estragou',
        'Milhares de reais em mercadoria perdidos de uma só vez',
        'Fiscalização exigindo registros de temperatura que ninguém tem como comprovar',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine saber a temperatura de todas as suas câmaras agora, de onde você estiver.',
      title: 'Monitoramento de ',
      titleAccent: 'Câmaras Frias',
      desc: 'A solução IoT da Zênite que vigia suas câmaras, freezers e balcões refrigerados sem parar: sensores sem fio enviam as leituras para a nuvem, e qualquer variação fora da faixa segura vira alerta imediato no seu celular.',
      image: '/assets/solucoes/camaras-frias-solucao.webp',
      imageLabel: 'Colaborador trabalhando em câmara fria enquanto o painel da Zênite exibe alerta de tempo de permanência',
      points: [
        { title: '+ Proteção', text: 'Problemas detectados em minutos, antes de virarem prejuízo no estoque.' },
        { title: '+ Conformidade', text: 'Histórico completo e relatórios automáticos, prontos para a vigilância sanitária.' },
      ],
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote: 'O alerta chegou de madrugada, antes de a temperatura comprometer o produto. Em uma única noite o sistema já se pagou.',
      author: 'Coordenação de Operações',
      role: 'Indústria de alimentos',
      org: 'Guaraves',
      photo: '/assets/depoimentos/genericos/homem-jovem-pardo.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Do sensor ao alerta, ',
      titleAccent: 'sem esforço da equipe',
      subtitle: 'Instalação rápida, sem obra e sem parar a operação. A partir daí, o monitoramento trabalha sozinho.',
      steps: [
        { icon: Thermometer, title: 'Sensores instalados', text: 'Sensores sem fio nas câmaras, freezers e balcões: instalação rápida, sem obra e sem parar a operação.' },
        { icon: Cloud, title: 'Leituras na nuvem', text: 'Temperatura e umidade medidas o tempo todo e enviadas automaticamente para a plataforma.' },
        { icon: Bell, title: 'Alerta na hora certa', text: 'Saiu da faixa segura? O time recebe o aviso no WhatsApp e no app em menos de 1 minuto.' },
        { icon: ClipboardCheck, title: 'Relatórios prontos', text: 'Histórico completo e relatórios de conformidade gerados sozinhos, prontos para a fiscalização.' },
      ],
      cta: { label: 'Quero ver funcionando', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'Da prancheta ao ',
      titleAccent: 'controle total',
      subtitle: 'Veja o que muda quando os sensores da Zênite assumem a vigilância das suas câmaras.',
      beforeLabel: 'Sem o monitoramento',
      afterLabel: 'Com o monitoramento',
      before: [
        'Conferência manual com prancheta, de hora em hora',
        'Madrugadas e fins de semana sem nenhum controle',
        'Defeito descoberto só quando o produto já estragou',
        'Estoques inteiros perdidos de uma só vez',
        'Registros incompletos na hora da fiscalização',
      ],
      after: [
        'Leituras automáticas 24/7, sem esforço da equipe',
        'Alertas no celular em menos de 1 minuto',
        'Problemas detectados antes de virarem perda',
        'Estoque protegido e prejuízo evitado',
        'Relatórios prontos para auditorias e vigilância sanitária',
      ],
      cta: { label: 'Quero essa proteção', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Mais que sensores, uma ',
      titleAccent: 'operação vigiada',
      subtitle: 'Há mais de 34 anos entregando segurança e tecnologia para empresas de todos os portes.',
      items: [
        { icon: Award, title: '34 anos de mercado', text: 'Experiência sólida e milhares de projetos entregues em segurança e monitoramento.' },
        { icon: Rocket, title: 'Instalação sem obra', text: 'Sensores sem fio instalados em poucas horas, sem quebra-quebra e sem parar a operação.' },
        { icon: Layers, title: 'Integrado à GuardIA', text: 'Temperatura, câmeras e controle de acesso podem viver no mesmo painel centralizado.' },
        { icon: Headset, title: 'Suporte humano', text: 'Time próximo que acompanha a implantação e atende rápido quando você precisa.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Do sensor ao relatório de conformidade: uma solução completa de monitoramento, pronta para câmaras frias, freezers, balcões e geladeiras de medicamentos.',
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
      items: [
        { icon: Thermometer, label: 'Sensores de temperatura e umidade sem fio' },
        { icon: Cloud, label: 'Plataforma de monitoramento em nuvem' },
        { icon: Bell, label: 'Alertas por WhatsApp, app e e-mail' },
        { icon: Smartphone, label: 'Acompanhamento pelo celular, de onde estiver' },
        { icon: Clock, label: 'Histórico completo de leituras, 24/7' },
        { icon: ClipboardCheck, label: 'Relatórios de conformidade automáticos' },
        { icon: Zap, label: 'Faixas seguras personalizadas por equipamento' },
        { icon: LayoutGrid, label: 'Várias unidades em um só painel' },
        { icon: ShieldCheck, label: 'Aviso imediato se um sensor ficar offline' },
        { icon: Headset, label: 'Implantação e suporte da equipe Zênite' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'não perde estoque',
      items: [
        {
          org: 'Guaraves', logo: '/assets/clientes/guaraves.webp',
          author: 'Coordenação', role: 'Operações', location: 'Guarabira/PB',
          quote: 'Monitoramos as câmaras de todas as unidades em um só painel. Qualquer variação de temperatura, a equipe fica sabendo na hora.',
        },
        {
          org: 'Clínica Top', logo: '/assets/clientes/clinica-top.webp',
          author: 'Equipe da Clínica', role: 'Saúde', location: 'Recife/PE',
          quote: 'Vacinas e medicamentos exigem temperatura controlada. Com os alertas automáticos, ganhamos segurança e tranquilidade para a equipe.',
        },
        {
          org: 'Rede de supermercados parceira', logo: '/assets/brand/icone-zenite.png',
          author: 'Gerência de Loja', role: 'Varejo alimentar', location: 'João Pessoa/PB',
          quote: 'Já tínhamos perdido freezer inteiro sem ninguém perceber. Hoje o alerta chega no celular antes de virar prejuízo.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'A instalação dos sensores exige obra ou parada da operação?',
          a: 'Não. Os sensores são sem fio e ficam prontos em poucas horas, sem quebra-quebra e sem interromper o funcionamento das câmaras. A equipe Zênite cuida de tudo.',
        },
        {
          q: 'Funciona para quais tipos de equipamento?',
          a: 'Câmaras frias, freezers, balcões refrigerados, expositores e geladeiras de vacinas e medicamentos. Cada equipamento tem a sua própria faixa segura de temperatura configurada.',
        },
        {
          q: 'O que acontece quando a temperatura sai da faixa segura?',
          a: 'A plataforma dispara alertas em menos de 1 minuto por WhatsApp, aplicativo e e-mail para as pessoas que você definir, e o evento fica registrado no histórico com hora e duração.',
        },
        {
          q: 'Os registros servem para a vigilância sanitária?',
          a: 'Sim. Todas as leituras são armazenadas automaticamente e viram relatórios de conformidade prontos para auditorias e inspeções, sem planilha e sem prancheta.',
        },
        {
          q: 'E se faltar energia ou a internet cair?',
          a: 'A ausência de leitura também vira alerta: se um sensor ficar offline, você fica sabendo na hora. Queda de energia ou de conexão nunca passa despercebida.',
        },
        {
          q: 'Consigo monitorar várias unidades ao mesmo tempo?',
          a: 'Sim. Todas as câmaras, de todas as unidades, aparecem em um único painel em nuvem, com visão por loja, por equipamento e por período.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página de Câmaras Frias e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Nunca mais perca estoque por falha de refrigeração',
      text: 'Fale com nosso time e descubra como o monitoramento de câmaras frias da Zênite protege seus produtos 24 horas por dia, do sensor ao relatório.',
      primaryCta: { label: 'Proteger meu estoque', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Instalação sem obra · Alertas em tempo real · Conformidade garantida',
    },
  },

  'avant-rh': {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Gestão de Jornada e Ponto Eletrônico',
      badgeIcon: UserCheck,
      titleLead: 'Avant RH: a jornada da sua equipe ',
      titleAccent: 'sob controle',
      subtitle:
        'Ponto eletrônico na nuvem com reconhecimento facial, biometria, aplicativo e web. Registros precisos e auditáveis, cálculo automático de horas e relatórios prontos para a folha, em conformidade com a legislação trabalhista.',
      primaryCta: { label: 'Solicitar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { count: 4, label: 'formas de registrar o ponto', icon: Fingerprint },
        { count: 100, suffix: '%', label: 'registros auditáveis', icon: ClipboardCheck },
        { count: 0, label: 'papel e planilhas na gestão', icon: FileText },
        { count: 34, prefix: '+', label: 'anos de experiência Zênite', icon: Award },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/avant-rh-ponto-eletronico.webp',
      horizontalImageLabel: 'Colaborador registrando o ponto no terminal facial do Avant RH',
      verticalImage: '/assets/solucoes/avant-rh-ponto-app.webp',
      verticalImageLabel: 'Colaboradora registrando o ponto pelo aplicativo do Avant RH',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/colegio-new-way.webp', alt: 'Colégio New Way' },
        ],
      },
      testimonial: {
        quote: 'O fechamento da folha, que levava dias, hoje sai em poucas horas.',
        author: 'Gestão de Pessoas',
        role: 'Indústria',
        org: 'Guarabira/PB',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'A jornada da sua equipe ainda é um ',
      titleAccent: 'ponto cego?',
      intensifier:
        'Cada registro impreciso vira passivo trabalhista, e a conta chega no fechamento da folha ou na Justiça.',
      cta: { label: 'Eu quero resolver', to: paths.faleConosco },
      items: [
        'Folha de ponto no papel ou em planilhas que ninguém confere',
        'Um colega registrando o ponto pelo outro, sem ninguém perceber',
        'Horas extras descobertas só no fechamento da folha',
        'Turnos e escalas diferentes, impossíveis de acompanhar de perto',
        'Registros que não atendem às exigências da legislação',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine a jornada de toda a equipe registrada, calculada e auditável, sem papel e sem retrabalho.',
      title: 'Conheça o ',
      titleAccent: 'Avant RH',
      desc: 'A plataforma de gestão de jornada da Zênite: o colaborador registra o ponto por reconhecimento facial, biometria, aplicativo ou navegador, e o sistema calcula horas, extras e banco de horas automaticamente, com relatórios prontos para a folha e conformidade com a legislação.',
      image: '/assets/solucoes/avant-rh-ponto-saude.webp',
      imageLabel: 'Colaboradora registrando o ponto no terminal facial do Avant RH em unidade de saúde',
      points: [
        { title: '+ Conformidade', text: 'Registros precisos e auditáveis, em dia com a legislação trabalhista e a LGPD.' },
        { title: '+ Produtividade', text: 'Cálculos e relatórios automáticos: o RH cuida de gente, não de planilha.' },
      ],
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote: 'Eliminamos os erros no ponto e liberamos o RH para cuidar de pessoas, não de planilhas.',
      author: 'Gestão de Pessoas',
      role: 'Operações',
      org: 'Indústria parceira',
      photo: '/assets/depoimentos/genericos/mulher-meia-idade-branca.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Do registro à folha, ',
      titleAccent: 'sem retrabalho',
      subtitle: 'O colaborador bate o ponto em segundos e a plataforma faz o resto: cálculo, conferência e relatório.',
      steps: [
        { icon: Fingerprint, title: 'Colaborador registra', text: 'Facial, biometria, aplicativo ou navegador: presencial ou remoto, em segundos.' },
        { icon: Cloud, title: 'Tudo sobe para a nuvem', text: 'Os registros caem direto na plataforma, protegidos contra fraude e adulteração.' },
        { icon: Zap, title: 'Cálculo automático', text: 'Horas trabalhadas, extras, atrasos e banco de horas calculados em tempo real.' },
        { icon: FileText, title: 'Relatórios prontos', text: 'Espelho de ponto e fechamento prontos para a folha, auditáveis e em conformidade.' },
      ],
      cta: { label: 'Quero ver funcionando', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'Do ponto no papel a uma ',
      titleAccent: 'jornada sob controle',
      subtitle: 'Veja o que muda quando o Avant RH assume a gestão de jornada da sua operação.',
      beforeLabel: 'Sem o Avant RH',
      afterLabel: 'Com o Avant RH',
      before: [
        'Ponto no papel, cartão ou planilha',
        'Registros feitos por outra pessoa',
        'Horas extras sem controle no dia a dia',
        'Fechamento de folha demorado e com erros',
        'Risco trabalhista a cada auditoria',
      ],
      after: [
        'Registro digital: facial, biometria, app e web',
        'Só a pessoa certa registra o próprio ponto',
        'Horas, atrasos e banco calculados na hora',
        'Folha fechada em horas, não em dias',
        'Registros auditáveis, em dia com a legislação',
      ],
      cta: { label: 'Quero essa transformação', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Mais que tecnologia, um ',
      titleAccent: 'parceiro',
      subtitle: 'Há mais de 34 anos entregando tecnologia e controle para empresas de todos os portes.',
      items: [
        { icon: Award, title: '34 anos de mercado', text: 'Experiência sólida em controle de acesso, jornada e gestão de pessoas.' },
        { icon: Layers, title: 'Ecossistema integrado', text: 'O mesmo cadastro facial do ponto serve ao controle de acesso da GuardIA.' },
        { icon: Headset, title: 'Suporte humano', text: 'Time próximo que atende rápido e acompanha toda a implantação.' },
        { icon: ShieldCheck, title: 'Confiança e LGPD', text: 'Dados biométricos tratados com segurança e conformidade total.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Uma plataforma completa de gestão de jornada, do registro do ponto ao relatório final para a folha de pagamento.',
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
      items: [
        { icon: ScanFace, label: 'Registro por reconhecimento facial' },
        { icon: Fingerprint, label: 'Biometria digital e senha' },
        { icon: Smartphone, label: 'Aplicativo para registro remoto' },
        { icon: Globe, label: 'Registro pelo navegador, de qualquer lugar' },
        { icon: CalendarClock, label: 'Turnos, escalas e banco de horas' },
        { icon: Zap, label: 'Cálculo automático de horas e extras' },
        { icon: FileText, label: 'Espelho de ponto e relatórios automáticos' },
        { icon: Layers, label: 'Integração com folha e sistemas de RH' },
        { icon: Bell, label: 'Alertas de atrasos, faltas e extras' },
        { icon: ShieldCheck, label: 'Conformidade com a legislação e a LGPD' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Guaraves', logo: '/assets/clientes/guaraves.webp',
          author: 'Gestão de Pessoas', role: 'Operações', location: 'Guarabira/PB',
          quote: 'Com turnos diferentes em várias unidades, o ponto era um desafio diário. Hoje acompanhamos tudo em um painel e a folha fecha sem surpresas.',
        },
        {
          org: 'Assessoria Contábil', logo: '/assets/clientes/assessoria.webp',
          author: 'Equipe de Atendimento', role: 'Contabilidade', location: 'João Pessoa/PB',
          quote: 'Os relatórios chegam prontos e auditáveis. O fechamento da folha dos nossos clientes ficou muito mais rápido e seguro.',
        },
        {
          org: 'Clínica Top', logo: '/assets/clientes/clinica-top.webp',
          author: 'Equipe da Clínica', role: 'Saúde', location: 'Recife/PE',
          quote: 'Plantões e escalas deixaram de ser dor de cabeça. Cada registro é preciso e a equipe confia no espelho de ponto.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'O Avant RH está em conformidade com a legislação trabalhista?',
          a: 'Sim. A plataforma se mantém atualizada com a legislação de ponto eletrônico, e todos os registros são auditáveis, com espelho de ponto e relatórios prontos para fiscalizações e para a folha.',
        },
        {
          q: 'Quais formas de registro de ponto estão disponíveis?',
          a: 'Quatro: reconhecimento facial, biometria digital, aplicativo no celular e navegador web. Você combina as formas conforme o perfil de cada equipe: fixa, em turnos ou remota.',
        },
        {
          q: 'Funciona para equipes remotas ou externas?',
          a: 'Sim. Pelo aplicativo ou pelo navegador, o colaborador registra o ponto de qualquer lugar, e o gestor acompanha tudo em tempo real no mesmo painel.',
        },
        {
          q: 'Como o sistema evita fraudes no ponto?',
          a: 'O reconhecimento facial e a biometria garantem que só a própria pessoa registre o seu ponto, sem cartões emprestados nem registros por colegas. Cada marcação fica protegida contra adulteração.',
        },
        {
          q: 'Integra com a folha de pagamento e sistemas de RH?',
          a: 'Sim. O Avant RH foi projetado para integração fluida: os cálculos de horas, extras e banco de horas saem prontos para a folha e para os sistemas de RH que a sua empresa já usa.',
        },
        {
          q: 'A implantação atrapalha a rotina da empresa?',
          a: 'Não. A implantação é assistida: cadastro, configuração de jornadas e treinamento conduzidos pela equipe Zênite, sem parar a sua operação.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página do Avant RH e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Coloque a jornada da sua equipe sob controle',
      text: 'Fale com nosso time e descubra como o Avant RH automatiza o ponto, elimina fraudes e entrega a folha pronta, em conformidade com a legislação.',
      primaryCta: { label: 'Solicitar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Demonstração em até 24h · Implantação assistida · Conformidade com a legislação',
    },
  },

  'avant-charge': {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Mobilidade Elétrica · Estações de Recarga',
      badgeIcon: PlugZap,
      titleLead: 'Avant Charge: recarga veicular que ',
      titleAccent: 'valoriza o seu negócio',
      subtitle:
        'Estações de recarga para veículos elétricos com carga rápida, gestão de consumo pelo aplicativo e cobrança automática, para estabelecimentos, condomínios e frotas que querem sair na frente.',
      primaryCta: { label: 'Solicitar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { count: 100, suffix: '%', label: 'compatível com os principais elétricos', icon: BatteryCharging },
        { value: '24/7', label: 'monitoramento remoto', icon: Cloud },
        { count: 1, label: 'app para gerir tudo', icon: Smartphone },
        { count: 34, prefix: '+', label: 'anos de experiência Zênite', icon: Award },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/avant-charge-recarga.webp',
      horizontalImageLabel: 'Veículo elétrico sendo carregado em estação de recarga',
      verticalImage: '/assets/solucoes/avant-charge-conectando.webp',
      verticalImageLabel: 'Cliente conectando o carregador Avant Charge ao carro elétrico',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/colegio-new-way.webp', alt: 'Colégio New Way' },
        ],
      },
      testimonial: {
        quote: 'O carregador virou diferencial: o cliente chega pela recarga e fica pelo serviço.',
        author: 'Gestão',
        role: 'Estabelecimento parceiro',
        org: 'João Pessoa/PB',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Os carros elétricos chegaram. E o seu negócio, ',
      titleAccent: 'está pronto?',
      intensifier:
        'A frota elétrica do Brasil cresce a cada ano. Quem oferecer recarga primeiro atrai esse público; quem demorar, assiste ele ir para o concorrente.',
      cta: { label: 'Quero sair na frente', to: paths.faleConosco },
      items: [
        'Clientes com carro elétrico procurando onde carregar e indo embora',
        'Condôminos pedindo ponto de recarga e o prédio sem estrutura',
        'Energia gasta sem controle de quem usou e quanto custou',
        'Instalações improvisadas, sem segurança nem garantia',
        'Frota elétrica parada por falta de planejamento de recarga',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine seu negócio gerando receita e fidelizando clientes enquanto o carro deles carrega.',
      title: 'Conheça o ',
      titleAccent: 'Avant Charge',
      desc: 'As estações de recarga da Zênite para estabelecimentos, condomínios e frotas: instalação flexível que se adapta a qualquer espaço, gestão inteligente de carga conforme a demanda e cobrança automática por sessão, tudo acompanhado pelo aplicativo.',
      image: '/assets/solucoes/avant-charge-estacao.webp',
      imageLabel: 'Estação Avant Charge instalada no estacionamento do estabelecimento',
      points: [
        { title: '+ Receita', text: 'A recarga é cobrada automaticamente por sessão: o carregador se paga e vira fonte de receita.' },
        { title: '+ Atração', text: 'Ponto de recarga atrai um público de alto valor e fortalece a imagem sustentável da marca.' },
      ],
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote: 'A recarga virou parte da experiência: o cliente conecta o carro, resolve a vida e sai com a bateria cheia.',
      author: 'Gestão',
      role: 'Comércio e serviços',
      org: 'Estabelecimento parceiro',
      photo: '/assets/depoimentos/genericos/homem-jovem-branco.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Da tomada certa à ',
      titleAccent: 'receita recorrente',
      subtitle: 'A Zênite cuida do projeto, da instalação e do suporte; você só acompanha os resultados no app.',
      steps: [
        { icon: Search, title: 'Diagnóstico do local', text: 'Avaliamos o espaço, a rede elétrica e o perfil de uso para dimensionar a estação certa.' },
        { icon: PlugZap, title: 'Instalação flexível', text: 'O carregador se adapta a qualquer ambiente: estacionamento, garagem ou fachada, sem obra complicada.' },
        { icon: Smartphone, title: 'Gestão pelo app', text: 'Status das recargas, consumo por usuário e disponibilidade: tudo em tempo real no celular.' },
        { icon: TrendingUp, title: 'Recarga vira receita', text: 'Cobrança automática por sessão e relatórios de consumo e faturamento.' },
      ],
      cta: { label: 'Quero ver funcionando', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'De estacionamento comum a ',
      titleAccent: 'ponto de recarga',
      subtitle: 'Veja o que muda quando o Avant Charge entra no seu espaço.',
      beforeLabel: 'Sem o Avant Charge',
      afterLabel: 'Com o Avant Charge',
      before: [
        'Clientes com elétricos indo para o concorrente',
        'Energia gasta sem saber quem usou',
        'Instalação improvisada e arriscada',
        'Nenhuma receita com a recarga',
        'Marca distante da pauta sustentável',
      ],
      after: [
        'Ponto de recarga que atrai e fideliza clientes',
        'Consumo medido por usuário e por sessão',
        'Equipamento homologado e resistente a intempéries',
        'Cobrança automática: recarga vira receita',
        'Sustentabilidade como diferencial da marca',
      ],
      cta: { label: 'Quero essa transformação', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Mais que tecnologia, um ',
      titleAccent: 'parceiro',
      subtitle: 'Há mais de 34 anos entregando tecnologia e infraestrutura para empresas de todos os portes.',
      items: [
        { icon: Award, title: '34 anos de mercado', text: 'Experiência sólida em projetos de infraestrutura e tecnologia em todo o Nordeste.' },
        { icon: Rocket, title: 'Projeto e instalação', text: 'Do diagnóstico elétrico ao go-live, com equipe própria e sem improviso.' },
        { icon: Layers, title: 'Ecossistema integrado', text: 'Recarga, controle de acesso e monitoramento com um só parceiro, ideal para condomínios.' },
        { icon: Headset, title: 'Suporte técnico local', text: 'Manutenção e reparo com equipe da região, sem depender de fabricante distante.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Da estação de recarga à gestão do consumo: um pacote completo para transformar energia em experiência e receita.',
      cta: { label: 'Agendar demonstração', to: paths.faleConosco },
      items: [
        { icon: PlugZap, label: 'Estações com tecnologia de carga rápida' },
        { icon: BatteryCharging, label: 'Compatível com os principais veículos elétricos' },
        { icon: Smartphone, label: 'App para monitorar e gerenciar as recargas' },
        { icon: CreditCard, label: 'Cobrança automática por sessão de recarga' },
        { icon: TrendingUp, label: 'Relatórios de consumo e de receita' },
        { icon: Zap, label: 'Gestão inteligente de carga conforme a demanda' },
        { icon: ShieldCheck, label: 'Resistente a chuva e temperaturas extremas' },
        { icon: Star, label: 'Customização estética com a sua marca' },
        { icon: Leaf, label: 'Redução da pegada de carbono do negócio' },
        { icon: Headset, label: 'Instalação e suporte técnico local' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Estabelecimento parceiro', logo: '/assets/brand/icone-zenite.png',
          author: 'Gestão', role: 'Comércio e serviços', location: 'João Pessoa/PB',
          quote: 'Instalamos o carregador no estacionamento e o movimento mudou: clientes de carro elétrico passaram a nos escolher pela recarga.',
        },
        {
          org: 'Condomínio parceiro', logo: '/assets/brand/icone-zenite.png',
          author: 'Síndico', role: 'Condomínio residencial', location: 'João Pessoa/PB',
          quote: 'Os moradores pediam ponto de recarga havia tempo. Com a medição por usuário, cada um paga o que consome, sem discussão em assembleia.',
        },
        {
          org: 'Frota parceira', logo: '/assets/brand/icone-zenite.png',
          author: 'Gestão de Frota', role: 'Logística', location: 'Recife/PE',
          quote: 'Com as estações próprias, a frota elétrica carrega no pátio com custo controlado e relatório por veículo.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'Os carregadores funcionam com qualquer carro elétrico?',
          a: 'Sim. As estações Avant Charge têm tecnologia de carga rápida e são compatíveis com a maioria dos veículos elétricos do mercado, dos modelos populares aos premium.',
        },
        {
          q: 'Como funciona a cobrança da recarga?',
          a: 'Você define a política: cortesia, tarifa por sessão ou por consumo. A cobrança é automática e cada recarga fica registrada com relatórios por usuário e por período.',
        },
        {
          q: 'A instalação exige obra no meu espaço?',
          a: 'Não necessariamente. A instalação é flexível e se adapta a estacionamentos, garagens e fachadas. Tudo começa com um diagnóstico gratuito do local e da rede elétrica.',
        },
        {
          q: 'O equipamento aguenta sol e chuva?',
          a: 'Sim. As estações são construídas para resistir a condições climáticas adversas, incluindo chuva e temperaturas extremas, prontas para áreas externas.',
        },
        {
          q: 'Posso personalizar o carregador com a minha marca?',
          a: 'Sim. Há opções de customização estética para que a estação combine com a identidade visual e o branding do seu estabelecimento.',
        },
        {
          q: 'E se o carregador precisar de manutenção?',
          a: 'A manutenção é simples e o suporte é local: a equipe da Zênite atende na sua região, sem depender de fabricante distante, com monitoramento remoto 24/7.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página do Avant Charge e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Transforme recarga em receita e diferencial',
      text: 'Fale com nosso time e descubra como o Avant Charge prepara o seu negócio, condomínio ou frota para a era dos veículos elétricos.',
      primaryCta: { label: 'Solicitar demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Diagnóstico gratuito · Instalação flexível · Suporte técnico local',
    },
  },

  'predio-inteligente': {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'Automação Predial · Alto Padrão',
      badgeIcon: Building2,
      titleLead: 'Prédio Inteligente: tecnologia premium que ',
      titleAccent: 'valoriza o m²',
      subtitle:
        'Uma experiência de alto padrão para o seu empreendimento: entrada fluida, segurança ativa com IA e conveniências que aceleram vendas no stand e protegem a valorização por anos.',
      primaryCta: { label: 'Falar com especialista', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      metrics: [
        { count: 3, label: 'fases: obra, entrega e evolução', icon: Layers },
        { count: 100, suffix: '%', label: 'compatível com qualquer marca de EV', icon: PlugZap },
        { value: 'LGPD', label: 'processamento local, sem nuvem', icon: ShieldCheck },
        { value: '3–4 anos', label: 'de proteção da valorização do m²', icon: TrendingUp },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/predio-lobby-premium.webp',
      horizontalImageLabel: 'Lobby de acesso premium com controle facial do Prédio Inteligente',
      verticalImage: '/assets/solucoes/predio-lazer-premium.webp',
      verticalImageLabel: 'Área de lazer premium com automação de cenários',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
          { src: '/assets/clientes/clinica-top.webp', alt: 'Clínica Top' },
          { src: '/assets/clientes/assessoria.webp', alt: 'Assessoria Contábil' },
          { src: '/assets/clientes/colegio-new-way.webp', alt: 'Colégio New Way' },
        ],
      },
      testimonial: {
        quote: 'O stand vende tecnologia que o comprador vê e entende.',
        author: 'Incorporadora parceira',
        role: 'Mercado imobiliário',
        org: 'João Pessoa/PB',
      },
    },

    // 3 — O problema / dor
    problem: {
      eyebrow: 'O problema',
      title: 'Seu empreendimento compete ',
      titleAccent: 'só por preço?',
      intensifier:
        'Comprador premium paga por experiência, e isso vira patrimônio. Sem diferenciação, o m² briga por desconto.',
      cta: { label: 'Quero me diferenciar', to: paths.faleConosco },
      items: [
        'Apartamentos parecidos disputando o comprador na planilha de preço',
        'Comprador pergunta por tecnologia e o stand não tem resposta',
        'Infraestrutura entregue sem preparo, retrofit caro depois',
        'Portaria, visitantes e entregas resolvidos no improviso',
        'Condomínio caro de operar, sem indicadores para o síndico',
      ],
    },

    // 4 — A solução
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine um empreendimento que se vende no stand e se valoriza morando.',
      title: 'Conheça o ',
      titleAccent: 'Prédio Inteligente',
      desc: 'O modelo Zênite Tech em três pilares: acesso e circulação inteligente, segurança ativa com IA (GuardIA) e conforto com eficiência operacional, planejado na planta, entregue equipado e evoluindo depois da obra.',
      image: '/assets/solucoes/predio-automacao.webp',
      imageLabel: 'Painel de automação residencial na parede do apartamento',
      points: [
        { title: '+ Valorização', text: 'Diferenciação imediata no stand, menos objeções e VGV protegido por 3–4 anos.' },
        { title: '+ Experiência', text: 'Entrada fluida por perfil, convites digitais e áreas comuns com cenários, do lobby à garagem.' },
      ],
      cta: { label: 'Ver o modelo completo', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque
    featured: {
      quote: 'A tecnologia virou argumento de venda: o comprador vê, toca e entende o valor do m².',
      author: 'Incorporadora parceira',
      role: 'Alto padrão',
      org: 'João Pessoa/PB',
      photo: '/assets/depoimentos/genericos/homem-jovem-branco-2.webp',
    },

    // 6 — Como funciona
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Da planta à operação, em ',
      titleAccent: '3 fases',
      subtitle: 'Método por etapas (obra, entrega e evolução) alinhado ao cronograma do empreendimento, sem retrabalho.',
      steps: [
        { icon: Search, title: 'Projeto e diretrizes', text: 'Rede estruturada, eletrodutos, QTA e pontos preparados junto ao projeto executivo.' },
        { icon: KeyRound, title: 'Entrega equipada', text: 'Controle de acesso, central de segurança e regras de operação configuradas na entrega.' },
        { icon: Smartphone, title: 'Morador no comando', text: 'Facial ou QR na entrada, convites digitais, reservas e cenários direto no app.' },
        { icon: Rocket, title: 'Evolução pós-obra', text: 'Upgrades por unidade e novos módulos conforme as prioridades do condomínio, sem retrofit.' },
      ],
      cta: { label: 'Quero esse método', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'De mais um lançamento a ',
      titleAccent: 'referência premium',
      subtitle: 'Veja o que muda quando o empreendimento nasce inteligente.',
      beforeLabel: 'Sem o Prédio Inteligente',
      afterLabel: 'Com o Prédio Inteligente',
      before: [
        'Empreendimento disputando por preço',
        'Objeções sem resposta no stand',
        'Infra sem preparo e retrofit caro depois',
        'Portaria e entregas no improviso',
        'Operação cara e sem indicadores',
      ],
      after: [
        'Diferenciação imediata no stand e nas campanhas',
        'Pitch de 30 segundos que o comprador entende',
        'Pronto para o futuro: automação e EV de fábrica',
        'Acesso, visitantes e entregas com regras e auditoria',
        'Condomínio eficiente, com indicadores para o síndico',
      ],
      cta: { label: 'Quero essa transformação', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Um só parceiro, do projeto à ',
      titleAccent: 'operação',
      subtitle: 'Há mais de 34 anos entregando tecnologia e segurança, agora integradas no seu empreendimento desde a planta.',
      items: [
        { icon: Award, title: '34 anos de mercado', text: 'Experiência sólida em acesso, segurança e telecom, com milhares de projetos entregues.' },
        { icon: Layers, title: 'Ecossistema próprio', text: 'GuardIA, ConciergIA, Avant Charge e Avant RH: tudo do mesmo fornecedor, integrado.' },
        { icon: ShieldCheck, title: 'LGPD de projeto', text: 'Reconhecimento facial com processamento local, sem nuvem: privacidade desde a concepção.' },
        { icon: Rocket, title: 'Método em 3 fases', text: 'Obra, entrega e evolução alinhadas ao cronograma, sem travar o habite-se.' },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Pacotes modulares (Essencial, Premium e Signature) que se adaptam ao posicionamento do empreendimento.',
      cta: { label: 'Montar meu pacote', to: paths.faleConosco },
      items: [
        { icon: ScanFace, label: 'Acesso facial e QR Code para moradores' },
        { icon: Users, label: 'Convite digital para visitantes' },
        { icon: UserCheck, label: 'Prestadores com janela de tempo e auditoria' },
        { icon: Cctv, label: 'GuardIA: CFTV com IA e central de segurança' },
        { icon: Package, label: 'Delivery premium com registro e lockers' },
        { icon: Lightbulb, label: 'Automação de áreas comuns com cenários' },
        { icon: Smartphone, label: 'Apartamentos smart-ready com app e assistentes' },
        { icon: PlugZap, label: 'Garagem com carregadores EV e rateio (OCPP)' },
        { icon: Droplets, label: 'Monitoramento de caixa d’água e infraestrutura' },
        { icon: ShieldCheck, label: 'LGPD: processamento local, sem nuvem' },
      ],
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem usa, ',
      titleAccent: 'recomenda',
      items: [
        {
          org: 'Incorporadora parceira', logo: '/assets/brand/icone-zenite.png',
          author: 'Diretoria Comercial', role: 'Mercado imobiliário', location: 'João Pessoa/PB',
          quote: 'A tecnologia entrou no material de vendas e virou argumento de diferenciação. O corretor explica em 30 segundos e o comprador entende o valor.',
        },
        {
          org: 'Construtora parceira', logo: '/assets/brand/icone-zenite.png',
          author: 'Engenharia', role: 'Obra e projeto', location: 'João Pessoa/PB',
          quote: 'As diretrizes chegaram na fase certa: rede, eletrodutos e QTA previstos no projeto, sem retrabalho no cronograma da obra.',
        },
        {
          org: 'Condomínio de alto padrão', logo: '/assets/brand/icone-zenite.png',
          author: 'Síndico', role: 'Operação condominial', location: 'João Pessoa/PB',
          quote: 'Regras claras para visitantes e prestadores, entregas com registro e indicadores para a administradora. A operação ficou mais leve.',
        },
      ],
    },

    // 11 — Perguntas frequentes
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'O que exatamente a Zênite entrega no Prédio Inteligente?',
          a: 'Um modelo em três pilares: acesso e circulação inteligente (facial, QR, convites digitais), segurança ativa com IA (GuardIA: CFTV com analíticos, central e alertas) e conforto com eficiência operacional (automação de áreas comuns, monitoramento de infraestrutura e indicadores para a gestão).',
        },
        {
          q: 'Como funciona a privacidade (LGPD)?',
          a: 'Privacidade desde o projeto: o reconhecimento facial usa processamento local, sem nuvem, com regras claras de acesso e trilhas de auditoria, em conformidade com a LGPD.',
        },
        {
          q: 'Dá para ativar por etapas?',
          a: 'Sim. O método tem 3 fases: obra (infraestrutura), entrega (sistemas configurados) e evolução (upgrades pós-obra). Os pacotes Essencial, Premium e Signature permitem crescer sem retrofit.',
        },
        {
          q: 'Como funciona o convite de visitante?',
          a: 'O morador envia um convite digital com validade definida; a entrada é registrada automaticamente, sem interfone e sem fila na portaria, com histórico completo para o condomínio.',
        },
        {
          q: 'Como funciona o carregamento de veículos elétricos?',
          a: 'A garagem nasce com infraestrutura preparada e carregadores inteligentes no padrão OCPP, compatíveis com qualquer marca de veículo, além de rateio por consumo e relatórios para o condomínio.',
        },
        {
          q: 'O que é o quadro de tecnologia (QTA)?',
          a: 'É o quadro dedicado de telecom e automação previsto ainda na obra: separa a infraestrutura de tecnologia da elétrica comum e deixa pontos, eletrodutos e rede prontos para os módulos atuais e futuros.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página do Prédio Inteligente e tenho uma dúvida.',
      },
    },

    // 12 — CTA final
    finalCta: {
      title: 'Vamos desenhar o modelo para o seu próximo empreendimento',
      text: 'Converse com nosso time e descubra como o Prédio Inteligente diferencia o stand, protege o VGV e valoriza o m², da planta à operação.',
      primaryCta: { label: 'Falar com especialista', to: paths.faleConosco },
      secondaryCta: { label: 'Falar no WhatsApp', href: contato.whatsapp },
      tagline: 'Método em 3 fases · Pacotes modulares · LGPD com processamento local',
    },
  },

  // ============================================================
  // FrioSafe · controle ocupacional de exposição ao frio.
  // Copy de origem: docs/fontes/friosafe-copy-original-2026-08-20.md (22 seções).
  // A copy é extensa e não caberia nos 12 blocos padrão, então esta entrada usa
  // também os 5 blocos OPCIONAIS do template (`gainsExtra`, `whyExtra`,
  // `problemExtra`, `solutionExtra`, `featuredExtra`), que reaproveitam os MESMOS
  // componentes de seção e só são renderizados quando a chave existe. Resultado:
  // 17 seções, sem inventar layout novo. Ver docs/content-model.md.
  // ============================================================
  friosafe: {
    // 1 — Hero + métricas da solução
    hero: {
      badge: 'GuardIA · Controle ocupacional',
      badgeIcon: Timer,
      titleLead: 'Sua operação controla a câmara fria. ',
      titleAccent: 'Mas consegue provar como?',
      subtitle:
        'Num supermercado, dezenas de colaboradores acessam câmaras diferentes ao longo do dia. O FrioSafe transforma cada entrada e saída registrada por leitura facial ou crachá em controle de exposição ao frio: permanência, pausa térmica, alertas e ocorrências. Tudo em tempo real, tudo documentado.',
      primaryCta: { label: 'Ver o FrioSafe funcionando', to: paths.faleConosco },
      secondaryCta: { label: 'Falar sobre o FrioSafe', href: contato.whatsapp },
      metrics: [
        { count: 100, suffix: ' min', label: 'de permanência contínua', icon: Timer },
        { count: 20, suffix: ' min', label: 'de pausa térmica', icon: Hourglass },
        { value: '24/7', label: 'semáforo de exposição', icon: Activity },
        { value: 'PDF + CSV', label: 'relatórios auditáveis', icon: FileSpreadsheet },
      ],
    },

    // 2 — Resultados comprovados
    proofGrid: {
      horizontalImage: '/assets/solucoes/camaras-frias-horizontal.webp',
      horizontalImageLabel:
        'Colaborador dentro da câmara fria de um supermercado, com o equipamento de acesso da Zênite na parede',
      // Mantém o equipamento Zênite (borda esquerda da foto) visível no corte ~4:3.
      horizontalImagePos: '20% center',
      verticalImage: '/assets/solucoes/camaras-frias-vertical.webp',
      verticalImageLabel: 'Gestor conferindo pelo celular a situação de cada câmara fria da loja',
      metric: {
        count: 2800,
        prefix: '+',
        label: 'clientes atendidos',
        sub: 'em todo o Brasil',
        logos: [
          { src: '/assets/clientes/supermercado-manaira.webp', alt: 'Supermercado Manaíra' },
          { src: '/assets/clientes/rede-menor-preco.webp', alt: 'Rede Menor Preço' },
          { src: '/assets/clientes/supermercado-assis.webp', alt: 'Supermercado Assis' },
          { src: '/assets/clientes/guaraves.webp', alt: 'Guaraves' },
        ],
      },
      testimonial: {
        quote: 'O dado nasce junto com a operação.',
        author: 'Supermercado Manaíra',
        role: 'Primeira operação',
        org: 'João Pessoa/PB',
      },
    },

    // 3 — O problema / dor (copy: seção 01)
    problem: {
      eyebrow: 'O problema',
      title: 'A dificuldade não é a entrada na câmara. É ',
      titleAccent: 'reconstruir depois o que aconteceu',
      intensifier:
        'Quando as respostas dependem de memória, planilha ou acompanhamento manual, o controle pode até existir. O difícil é demonstrar que ele existiu.',
      cta: { label: 'Quero resolver isso', to: paths.faleConosco },
      items: [
        'Ninguém sabe com precisão quanto tempo cada colaborador ficou dentro de cada câmara',
        'A pausa térmica depende de alguém lembrar, cronometrar e anotar',
        'Retorno antecipado à câmara passa em branco e não deixa registro',
        'Surge um questionamento e a resposta vira reconstrução de memória meses depois',
        'Planilha preenchida depois do fato não comprova o que aconteceu na hora',
      ],
    },

    // 4 — A solução (copy: seção 04)
    solution: {
      eyebrow: 'A solução',
      dream: 'Imagine saber, agora, quem está dentro de cada câmara e há quanto tempo.',
      title: 'Conheça o ',
      titleAccent: 'FrioSafe',
      desc: 'A plataforma da Zênite Tech para controle ocupacional de exposição ao frio. Ela usa os eventos de leitura facial ou crachá que já chegam do GuardIA e acompanha o que acontece depois que o colaborador passa pela porta: permanência, alerta, saída, pausa térmica, ocorrência e relatório.',
      image: '/assets/solucoes/camaras-frias-solucao.webp',
      imageLabel:
        'Painel de TV dentro da câmara fria avisando o colaborador de que ele está perto do limite de tempo',
      points: [
        {
          title: '+ Significado',
          text: 'O controle de acesso informa que o colaborador entrou às 08:10. O FrioSafe informa que ele está em exposição, se aproxima do limite, recebeu alerta, saiu e iniciou a pausa.',
        },
        {
          title: '+ Prova',
          text: 'Cada etapa fica registrada no instante em que acontece, em vez de reconstruída depois, quando alguém pergunta.',
        },
      ],
      cta: { label: 'Agendar uma demonstração', to: paths.faleConosco },
    },

    // 5 — Depoimento em destaque: o gancho jurídico (copy: seção 02)
    featured: {
      quote: 'Não basta fazer a pausa. Pode ser preciso comprovar que ela foi concedida.',
      author: 'Art. 253 da CLT',
      role: '100 min de trabalho contínuo e 20 de repouso',
      org: 'Referência para exposição ao frio',
      photo: '/assets/ambientes/sala-de-reuniao.webp',
    },

    // 6 — Como funciona: os 9 passos da copy condensados em 5 etapas (seção 05)
    howItWorks: {
      eyebrow: 'Como funciona',
      title: 'Do acesso ao ',
      titleAccent: 'relatório',
      subtitle: 'O colaborador passa pela porta como já passa hoje. O resto acontece sozinho.',
      steps: [
        {
          icon: ScanFace,
          title: 'Identificação',
          text: 'A entrada e a saída acontecem por leitura facial ou crachá, e o GuardIA envia o evento para o ecossistema da Zênite.',
        },
        {
          icon: Timer,
          title: 'Permanência em curso',
          text: 'O FrioSafe começa a contar. O semáforo mostra verde dentro do período, amarelo perto do limite, vermelho quando ele é ultrapassado e azul na pausa térmica.',
        },
        {
          icon: BellRing,
          title: 'Alerta preventivo',
          text: 'Antes do limite, o sistema avisa. O gestor ganha uma janela para agir e o colaborador pode ser notificado pelo aplicativo.',
        },
        {
          icon: Hourglass,
          title: 'Pausa acompanhada',
          text: 'A saída inicia o acompanhamento do período de repouso. Se houver retorno antecipado, a situação é sinalizada de novo.',
        },
        {
          icon: FileCheck2,
          title: 'Ocorrência e relatório',
          text: 'Regra ultrapassada gera ocorrência formal, que o gestor trata com providência e justificativa. Tudo vira relatório em PDF e CSV.',
        },
      ],
      cta: { label: 'Quero ver funcionando', to: paths.faleConosco },
    },

    // 6b — [OPCIONAL] Antes/depois nº 1: controle manual x FrioSafe (seção 17)
    gainsExtra: {
      eyebrow: 'Controle manual x FrioSafe',
      title: 'A mesma rotina, ',
      titleAccent: 'com prova no fim',
      subtitle: 'O que muda quando o processo deixa de depender de alguém acompanhar.',
      beforeLabel: 'No controle manual',
      afterLabel: 'Com o FrioSafe',
      before: [
        'Permanência cronometrada e conferida à mão',
        'Aproximação do limite depende de alguém acompanhar',
        'Pausa térmica controlada num processo paralelo',
        'Exceção anotada depois, se alguém lembrar',
        'Correção substitui o dado anterior e apaga o passado',
      ],
      after: [
        'Permanência calculada automaticamente pelo evento de acesso',
        'Alerta no sistema antes de o limite ser ultrapassado',
        'Pausa acompanhada dentro do próprio FrioSafe',
        'Ocorrência formal criada na hora, com tratamento obrigatório',
        'Correção registrada preservando o histórico original',
      ],
      cta: { label: 'Comparar com a minha operação', to: paths.faleConosco },
    },

    // 6c — [OPCIONAL] Quatro áreas atendidas (seções 12 a 15)
    whyExtra: {
      eyebrow: 'Para quem o FrioSafe trabalha',
      title: 'Um registro só, ',
      titleAccent: 'quatro áreas atendidas',
      subtitle: 'O mesmo dado que nasce na porta da câmara responde uma pergunta diferente em cada mesa.',
      items: [
        {
          icon: TrendingUp,
          title: 'Diretoria',
          text: 'Visibilidade sobre quem acessa, quanto tempo permanece, quais câmaras concentram acesso e como cada ocorrência foi tratada. A operação para de depender de "acho que foi feito".',
        },
        {
          icon: Users,
          title: 'RH',
          text: 'Entradas, saídas, permanência, pausas e histórico por colaborador organizados durante a operação, em vez de procurados quando a demanda aparece.',
        },
        {
          icon: Scale,
          title: 'Jurídico',
          text: 'Uma sequência rastreável de entrada, permanência, alerta, saída, pausa, ocorrência e tratamento. A documentação nasce junto com o processo.',
        },
        {
          icon: HardHat,
          title: 'Segurança do Trabalho',
          text: 'Aproximação de limites, pausas, alertas e reincidências à vista, para agir enquanto a operação acontece e não apenas registrar a exceção.',
        },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 6d — [OPCIONAL] Diagnóstico: as perguntas do checklist (seção 16)
    problemExtra: {
      eyebrow: 'Diagnóstico',
      title: 'Seu supermercado responderia ',
      titleAccent: 'estas perguntas agora?',
      intensifier:
        'Se várias respostas forem "precisamos verificar" ou "depende de alguém conferir", há espaço para transformar esse processo em um controle estruturado.',
      cta: { label: 'Avaliar a minha operação', to: paths.faleConosco },
      items: [
        'Quem acessou a câmara de carnes ontem, e quanto tempo cada um permaneceu?',
        'Quem se aproximou do limite e quem cumpriu a pausa térmica?',
        'Houve retorno antecipado à câmara em algum turno?',
        'Quais situações geraram ocorrência, e como cada uma foi tratada?',
        'É possível demonstrar hoje o que aconteceu seis meses atrás?',
      ],
    },

    // 6e — [OPCIONAL] Diferencial de arquitetura (seções 08 e 09)
    solutionExtra: {
      eyebrow: 'Diferencial de arquitetura',
      dream: 'Sem tag, sem pulseira e sem antena nova no teto.',
      title: 'A inteligência fica no ',
      titleAccent: 'software',
      desc: 'Muitas soluções de monitoramento criam uma camada física nova para identificar quem entrou: tag, beacon, RFID, antena, receptor, um dispositivo por colaborador. O FrioSafe segue outro caminho. Quando a operação já tem controle de acesso integrado ao GuardIA, ele usa os próprios eventos de leitura facial ou crachá.',
      // Diagrama próprio (SVG flat, paleta oficial): os dois caminhos empilhados.
      image: '/assets/solucoes/friosafe-arquitetura.svg',
      imageLabel:
        'Comparativo das duas arquiteturas: acima o caminho com tag por pessoa, antena, receptor e plataforma extra; abaixo o caminho do FrioSafe, que usa a leitura facial do GuardIA que a operação já tem',
      points: [
        {
          title: '+ Menos infraestrutura',
          text: 'Nada de comprar, instalar, distribuir, substituir e inventariar mais um dispositivo por colaborador.',
        },
        {
          title: '+ Aproveitamento',
          text: 'Quando a infraestrutura adequada já existe, o investimento feito em controle de acesso passa a render uma camada nova de informação.',
        },
      ],
      cta: { label: 'Ver como funciona com o GuardIA', to: paths.faleConosco },
    },

    // 7 — O que o cliente ganha (antes → depois), o resultado (seção 18)
    gains: {
      eyebrow: 'Antes e depois',
      title: 'De “nós controlamos” para ',
      titleAccent: '“está tudo registrado”',
      subtitle: 'A mesma operação, com um histórico que responde sozinho.',
      beforeLabel: 'Sem o FrioSafe',
      afterLabel: 'Com o FrioSafe',
      before: [
        'A empresa afirma que controla, sem poder mostrar como',
        'A permanência de cada colaborador é estimativa',
        'O aviso chega depois do limite, quando chega',
        'A ocorrência se dilui entre anotação e conversa de corredor',
        'O histórico precisa ser montado quando alguém pergunta',
      ],
      after: [
        'A empresa mostra quem entrou, onde, quando e por quanto tempo',
        'A permanência é calculada a partir do evento de acesso',
        'O alerta chega antes, com janela para o gestor agir',
        'A ocorrência exige providência e justificativa registradas',
        'O histórico já está pronto, com trilha de auditoria',
      ],
      cta: { label: 'Quero esse registro', to: paths.faleConosco },
    },

    // 8 — Por que a Zênite Tech
    why: {
      eyebrow: 'Por que a Zênite Tech?',
      title: 'Quem instala o acesso é quem ',
      titleAccent: 'entende a operação',
      subtitle: 'Há mais de 34 anos entregando tecnologia para empresas de todos os portes na Paraíba e no Nordeste.',
      items: [
        {
          icon: Award,
          title: '34 anos de mercado',
          text: 'Mais de 2.800 clientes atendidos e milhares de projetos entregues em controle de acesso, telefonia e gestão de pessoas.',
        },
        {
          icon: Layers,
          title: 'Nasce integrado ao GuardIA',
          text: 'O FrioSafe não é uma ilha: consome os eventos do controle de acesso que a própria Zênite instala e mantém.',
        },
        {
          icon: ShieldCheck,
          title: 'LGPD desde o desenho',
          text: 'Dados isolados por empresa, permissão por perfil e trilha de auditoria em cada alteração de registro.',
        },
        {
          icon: Headset,
          title: 'Suporte local e humano',
          text: 'Time na Paraíba acompanhando a implantação e atendendo rápido, sem fila de chamado em outro estado.',
        },
      ],
      cta: { label: 'Falar com um especialista', to: paths.faleConosco },
    },

    // 9 — Funcionalidades + o que tem incluso (as 4 interfaces da seção 11)
    packageInfo: {
      eyebrow: 'A solução completa',
      title: 'Tudo o que vem ',
      titleAccent: 'incluso',
      desc: 'Do evento de acesso ao relatório exportado: as quatro interfaces do produto e tudo o que elas registram.',
      cta: { label: 'Agendar uma demonstração', to: paths.faleConosco },
      items: [
        { icon: MonitorPlay, label: 'Painel do Gestor com a operação em tempo real' },
        { icon: Smartphone, label: 'App do Colaborador com os próprios tempos e avisos' },
        { icon: LayoutGrid, label: 'Painel de TV ou totem dentro da operação' },
        { icon: Building2, label: 'Administração multiempresa e multiunidade' },
        { icon: Activity, label: 'Semáforo de exposição: verde, amarelo, vermelho e azul' },
        { icon: BellRing, label: 'Alerta preventivo antes de o limite ser ultrapassado' },
        { icon: TriangleAlert, label: 'Ocorrência formal com tratamento obrigatório do gestor' },
        { icon: History, label: 'Trilha de auditoria: o que mudou, quem mudou e por quê' },
        { icon: FileSpreadsheet, label: 'Relatórios de acesso, ocorrência e auditoria em PDF e CSV' },
        { icon: ScanFace, label: 'Integração com o GuardIA por leitura facial ou crachá' },
      ],
    },

    // 9b — [OPCIONAL] Operação real: a primeira implantação (seção 19)
    featuredExtra: {
      quote: 'O FrioSafe já saiu da apresentação e entrou na rotina de uma operação real de supermercado.',
      author: 'Supermercado Manaíra',
      role: 'Primeira operação do FrioSafe',
      org: 'João Pessoa/PB',
      // Foto diferente da usada no proofGrid desta mesma página (era a horizontal).
      photo: '/assets/solucoes/camaras-frias-vertical.webp',
    },

    // 10 — Cases e depoimentos
    cases: {
      eyebrow: 'Cases e depoimentos',
      title: 'Quem já controla, ',
      titleAccent: 'já registra',
      items: [
        {
          org: 'Supermercado Manaíra',
          logo: '/assets/clientes/supermercado-manaira.webp',
          author: 'Operação',
          role: 'Varejo alimentar',
          location: 'João Pessoa/PB',
          quote: 'Primeira operação do FrioSafe. O produto evolui dentro do dia a dia da loja, com as câmaras, os turnos e o volume de acesso reais.',
        },
        {
          org: 'Rede de supermercados parceira',
          logo: '/assets/brand/icone-zenite.png',
          author: 'Diretoria',
          role: 'Varejo alimentar',
          location: 'Paraíba',
          quote: 'A pergunta que sempre travava a reunião era onde estavam os registros. Hoje a permanência e a pausa saem em relatório, por colaborador e por câmara.',
        },
        {
          org: 'Operação de alimentos parceira',
          logo: '/assets/brand/icone-zenite.png',
          author: 'Segurança do Trabalho',
          role: 'Indústria de alimentos',
          location: 'Nordeste',
          quote: 'O alerta preventivo mudou a rotina: dá tempo de agir antes de o limite ser ultrapassado, em vez de só justificar depois.',
        },
      ],
    },

    // 11 — Perguntas frequentes (seção 21)
    faq: {
      title: 'Perguntas ',
      titleAccent: 'frequentes',
      items: [
        {
          q: 'O FrioSafe é um sistema de ponto?',
          a: 'Não. O FrioSafe faz controle ocupacional de exposição ao frio. O sistema de ponto registra a jornada do trabalhador; o FrioSafe acompanha especificamente o acesso, a permanência em ambientes refrigerados e os períodos relacionados à pausa térmica. Ele não substitui o controle oficial de jornada e não é REP-P.',
        },
        {
          q: 'Preciso instalar beacon, pulseira ou tag para cada funcionário?',
          a: 'Não. O FrioSafe não depende de uma camada proprietária de beacons, tags BLE ou infraestrutura RTLS. Quando a operação já tem a infraestrutura de acesso adequada integrada ao GuardIA, os próprios eventos de leitura facial ou crachá alimentam o controle.',
        },
        {
          q: 'Meu supermercado já usa o GuardIA. Preciso substituir?',
          a: 'Não. O FrioSafe se integra ao GuardIA, que continua responsável pelo controle de acesso. O FrioSafe transforma esses eventos numa camada nova de inteligência: acesso, permanência, alerta, pausa, ocorrência e relatório.',
        },
        {
          q: 'O que acontece quando um limite é ultrapassado?',
          a: 'A situação gera uma ocorrência formal, que não desaparece sozinha. O gestor precisa analisar o caso, registrar a providência adotada e informar sua justificativa. Antes disso, ainda dentro do período, o sistema já emite um alerta preventivo para dar janela de ação.',
        },
        {
          q: 'O FrioSafe substitui laudo de insalubridade?',
          a: 'Não. A caracterização de insalubridade depende das avaliações técnicas aplicáveis, e o FrioSafe não substitui laudos nem perícias. Ele atua no controle de acesso, permanência, pausa térmica e na documentação desses eventos, tendo como referência o Art. 253 da CLT e a NR-36.',
        },
        {
          q: 'O sistema elimina o risco de processo trabalhista?',
          a: 'Não existe tecnologia capaz de garantir que uma empresa não sofrerá questionamentos, fiscalizações ou processos. O que o FrioSafe oferece são registros objetivos e auditáveis sobre como o controle foi realizado, incluindo a trilha de auditoria de cada correção.',
        },
      ],
      ask: {
        placeholder: 'Tire suas dúvidas aqui',
        fallbackMessage: 'Olá! Vim pela página do FrioSafe e tenho uma dúvida.',
      },
    },

    // 12 — CTA final (seção 22)
    finalCta: {
      title: 'Seu supermercado já controla. Agora transforme esse controle em registro',
      text: 'Veja numa demonstração como o FrioSafe acompanha entrada, permanência, semáforo de exposição, alertas, pausa térmica, ocorrência, tratamento do gestor, relatórios e trilha de auditoria.',
      primaryCta: { label: 'Quero uma demonstração', to: paths.faleConosco },
      secondaryCta: { label: 'Falar sobre o FrioSafe', href: contato.whatsapp },
      tagline: 'Sem dispositivo extra por colaborador · Integrado ao GuardIA · Relatórios em PDF e CSV',
    },
  },
}

export const hasSolutionDetail = (id) => Object.prototype.hasOwnProperty.call(solutionDetails, id)
export const solucaoDetailPath = (id) => `${paths.solucoes}/${id}`

// Link de destino de uma solução: detalhe quando existir, senão o href padrão.
export const solutionLink = (s) => (hasSolutionDetail(s.id) ? solucaoDetailPath(s.id) : s.href)
