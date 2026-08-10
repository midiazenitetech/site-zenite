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
  BellRing, ShieldCheck, Users, MessageCircle, PhoneCall,
} from 'lucide-react'
import { paths } from './links.js'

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

    // Textos da seção de soluções recomendadas (destaque no título + subtítulo).
    showcase: {
      titleLead: 'As soluções ideais para o seu ',
      titleAccent: 'condomínio',
      subtitle: 'Combine conforme o porte e a necessidade do empreendimento — e aprofunde em cada página.',
    },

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

    // Bloco de destaque — depoimento em destaque com foto de pessoa.
    // ⚠️ PLACEHOLDER DE TESTE: não há depoimento real de síndico ainda. A citação, o
    // nome e a foto abaixo são FICTÍCIOS (banco genérico) — trocar por um depoimento
    // real e atribuído (foto + nome) quando o cliente enviar.
    testimonial: {
      quote:
        'Mais segurança para quem mora e menos preocupação para quem administra. Hoje sei exatamente quem entra e sai, e o custo com portaria caiu.',
      name: 'Síndico',
      role: 'Condomínio residencial',
      photo: '/assets/depoimentos/genericos/homem-meia-idade-branco.webp',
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

  escolas: {
    name: 'Escolas',
    nameSingular: 'escola',

    hero: {
      eyebrow: 'Segmentos · Escolas',
      titleLead: 'Mais segurança e tranquilidade para a sua ',
      titleAccent: 'escola',
      subtitle:
        'Reconhecimento facial na portaria, aviso instantâneo para os pais e controle total de quem entra e sai. A tecnologia da Zênite protege os alunos e organiza a rotina escolar — sem obras e sem parar as aulas.',
      image: '/assets/solucoes/escolas-pai-filha.webp',
      imageAlt: 'Pai recebendo a filha na saída da escola',
      pills: [
        { label: 'Portaria com facial', className: '-left-4 top-[7%]' },
        { label: 'Aviso aos pais', className: '-right-4 top-[14%]' },
        { label: 'Painel de chamada', className: '-right-4 bottom-[12%]' },
        { label: 'Controle de acesso', className: '-left-4 bottom-[7%]' },
      ],
    },

    // Bento "em resumo" — panorama do valor em um olhar.
    summary: {
      eyebrow: 'Em resumo',
      titleLead: 'Uma escola inteira, ',
      titleAccent: 'sob controle',
      image: '/assets/solucoes/escolas-plataforma.webp',
      imageAlt: 'Alunos passando pela catraca com reconhecimento facial na escola',
      imageVertical: '/assets/solucoes/escolas-hero.webp',
      imageVerticalAlt: 'Aluno sendo reconhecido pela catraca facial da escola',
      metricA: { prefix: '+', value: 52, label: 'escolas já protegidas', note: 'GGE, INA, ISO, New Way' },
      metricB: { value: 100, suffix: '%', label: 'das entradas e saídas registradas com data, hora e foto' },
    },

    // "Por que a Zênite" em split (imagem + lista de features).
    why: {
      eyebrow: 'Por que a Zênite',
      titleLead: 'Feito para a realidade de uma ',
      titleAccent: 'escola',
      intro:
        'Da portaria à comunicação com os pais, uma só plataforma para proteger os alunos, organizar a rotina e dar tranquilidade às famílias — com gente de verdade do seu lado no dia a dia.',
      image: '/assets/solucoes/escolas-entrada.webp',
      imageAlt: 'Mãe levando a filha à entrada da escola',
      items: [
        { icon: ScanFace, title: 'Portaria com reconhecimento facial', text: 'A IA identifica cada aluno em 0,3 segundo — mesmo com óculos, boné ou franja — liberando a catraca sem filas e sem cartão para perder.' },
        { icon: BellRing, title: 'Pais avisados em tempo real', text: 'A cada entrada e saída, o responsável recebe a notificação no celular — acaba a angústia de não saber se o filho chegou.' },
        { icon: ShieldCheck, title: 'Só entra quem é autorizado', text: 'Estranhos não passam pela portaria: o acesso é liberado apenas a alunos, funcionários e responsáveis cadastrados.' },
        { icon: Users, title: 'Mais perto das famílias', text: 'Comunicação ágil pelo WhatsApp e canais integrados, com histórico consultável — sem depender de bilhete ou telefonema.' },
      ],
    },

    // Curadoria + hand-off. Ordem: acesso escolar → saída → comunicação → jornada dos funcionários.
    solutions: ['escolas', 'painel-de-chamada', 'whatsapp-com-ia', 'avant-rh'],

    showcase: {
      titleLead: 'As soluções ideais para a sua ',
      titleAccent: 'escola',
      subtitle: 'Combine conforme o porte e a necessidade da sua instituição — e aprofunde em cada página.',
    },

    // Processo de relacionamento em timeline.
    process: {
      eyebrow: 'Como trabalhamos',
      title: 'Da primeira visita ao dia a dia, sem parar as aulas',
      steps: [
        { icon: Search, title: 'Visita e diagnóstico gratuito', text: 'Conhecemos a escola e desenhamos a solução para a sua realidade — portaria, número de alunos e turnos.' },
        { icon: Wrench, title: 'Instalação sem obras', text: 'Implantação em poucos dias, sem interromper as aulas nem a rotina da secretaria.' },
        { icon: HandCoins, title: 'Operação assistida', text: 'Cadastro dos alunos, app para os pais e treinamento da equipe da portaria e da coordenação.' },
        { icon: LifeBuoy, title: 'Suporte de verdade', text: 'Acompanhamento contínuo, com 99,9% de disponibilidade e um time que atende quando você precisa.' },
      ],
    },

    // ⚠️ Depoimento REAL (Colégio New Way, controle de acesso escolar). Confirmar o nome
    // "Gardênia Sabóia" com o cliente (lido de crachá) — mesma pessoa dos Reels da home.
    testimonial: {
      quote:
        'A segurança da nossa escola mudou de patamar. Hoje sabemos exatamente quem entra e sai, em tempo real, e sem burocracia para as famílias.',
      name: 'Gardênia Sabóia',
      role: 'Coordenadora · Colégio New Way',
      photo: '/assets/depoimentos/reels/gardenia-newway.webp',
    },

    faq: {
      title: 'Perguntas que toda ',
      titleAccent: 'escola',
      titleTail: ' faz',
      ask: {
        placeholder: 'Tem uma dúvida sobre a sua escola? Escreva aqui…',
        fallbackMessage: 'Gostaria de saber mais sobre as soluções da Zênite para escolas.',
      },
      items: [
        { q: 'Precisa de obra para instalar?', a: 'Não. A instalação é rápida (em poucos dias) e não exige obras nem interrompe as aulas — aproveitamos a estrutura que a escola já tem.' },
        { q: 'Funciona mesmo com muitos alunos ao mesmo tempo?', a: 'Sim. O reconhecimento facial leva cerca de 0,3 segundo por aluno, então a portaria flui sem filas mesmo nos horários de pico de entrada e saída.' },
        { q: 'E se o aluno mudar o visual (óculos, corte de cabelo)?', a: 'A IA continua reconhecendo — ela identifica o aluno mesmo com óculos, boné, franja ou mudança de visual.' },
        { q: 'Os dados e as imagens dos alunos ficam seguros?', a: 'Sim. Todo o tratamento é feito em conformidade com a LGPD, com acesso restrito a imagens e biometria.' },
        { q: 'Os pais precisam instalar algo?', a: 'Os responsáveis recebem as notificações de entrada e saída de forma simples, e a Zênite orienta o cadastro e dá suporte às famílias.' },
      ],
    },

    cta: {
      title: 'Pronto para uma escola mais segura e tranquila?',
      subtitle: 'Agende uma visita gratuita e receba uma proposta sob medida para a sua escola — sem compromisso.',
    },
  },

  clinicas: {
    name: 'Clínicas',
    nameSingular: 'clínica',

    hero: {
      eyebrow: 'Segmentos · Clínicas',
      titleLead: 'Tecnologia que cuida da rotina da sua ',
      titleAccent: 'clínica',
      subtitle:
        'Agendamento no WhatsApp com IA, telefonia profissional e controle de acesso seguro para o ambiente de saúde. Menos ligações perdidas, mais pacientes atendidos — com quem entrega tecnologia há mais de 34 anos.',
      image: '/assets/segmentos/clinicas-recepcao-ubs.webp',
      imageAlt: 'Recepção de unidade de saúde com painel de senha e guichês de atendimento',
      pills: [
        { label: 'Agendamento por WhatsApp', className: '-left-4 top-[7%]' },
        { label: 'Telefonia profissional', className: '-right-4 top-[14%]' },
        { label: 'Acesso seguro', className: '-right-4 bottom-[12%]' },
        { label: 'Conformidade LGPD', className: '-left-4 bottom-[7%]' },
      ],
    },

    // Bento "em resumo" — panorama do valor em um olhar.
    summary: {
      eyebrow: 'Em resumo',
      titleLead: 'Uma clínica inteira, ',
      titleAccent: 'sob controle',
      image: '/assets/segmentos/clinicas-senha-chamada.webp',
      imageAlt: 'Sala de espera de clínica com painel de senha e chamada',
      // ⚠️ PLACEHOLDER: foto genérica de atendente (call-center) — trocar por foto real
      // da recepção de uma clínica quando o cliente enviar.
      imageVertical: '/assets/solucoes/conciergia-atendente.webp',
      imageVerticalAlt: 'Recepcionista atendendo pacientes por telefone',
      metricA: { value: 70, suffix: '%', label: 'das dúvidas resolvidas pela IA, 24h por dia', note: 'sem ocupar a recepção' },
      metricB: { value: 40, suffix: '%', label: 'menos no tempo médio de atendimento' },
    },

    // "Por que a Zênite" em split (imagem + lista de features).
    why: {
      eyebrow: 'Por que a Zênite',
      titleLead: 'Feito para a realidade de uma ',
      titleAccent: 'clínica',
      intro:
        'Da primeira mensagem do paciente ao pós-consulta, uma só plataforma para atender melhor, não perder contatos e proteger dados sensíveis — com gente de verdade do seu lado no dia a dia.',
      // ⚠️ PLACEHOLDER: foto genérica de atendente — trocar por foto real de
      // profissional/recepção de clínica quando o cliente enviar.
      image: '/assets/solucoes/pabx-atendente.webp',
      imageAlt: 'Atendente de clínica sorrindo durante um atendimento',
      items: [
        { icon: MessageCircle, title: 'Agendamento no WhatsApp com IA', text: 'A IA conversa, tira dúvidas e agenda 24h por dia — a recepção para de repetir o mesmo e o paciente marca sozinho, na hora.' },
        { icon: PhoneCall, title: 'Telefonia profissional', text: 'Nunca mais perca uma ligação: ramais, URA e gravação dão à clínica cara de operadora, sem central física.' },
        { icon: ShieldCheck, title: 'Dados e acesso protegidos', text: 'Controle de acesso ao ambiente de saúde e tratamento de dados em conformidade com a LGPD — prontuários e imagens seguros.' },
        { icon: ClipboardList, title: 'Tudo registrado e auditável', text: 'Cada atendimento e acesso fica com histórico consultável — organização e prova na hora para qualquer necessidade.' },
      ],
    },

    // Curadoria + hand-off. Suíte de atendimento da saúde + jornada da equipe.
    solutions: ['whatsapp-com-ia', 'pabx', 'conciergia', 'avant-rh'],

    showcase: {
      titleLead: 'As soluções ideais para a sua ',
      titleAccent: 'clínica',
      subtitle: 'Combine conforme o porte e a rotina do seu atendimento — e aprofunde em cada página.',
    },

    // Processo de relacionamento em timeline.
    process: {
      eyebrow: 'Como trabalhamos',
      title: 'Do diagnóstico ao dia a dia, sem parar o atendimento',
      steps: [
        { icon: Search, title: 'Diagnóstico gratuito', text: 'Entendemos a rotina da clínica — volume de contatos, agenda e telefonia — e desenhamos a solução ideal.' },
        { icon: Wrench, title: 'Implantação sem transtorno', text: 'Configuração da IA, dos ramais e do controle de acesso sem interromper os atendimentos.' },
        { icon: HandCoins, title: 'Operação assistida', text: 'Treinamento da recepção, ajuste dos fluxos de agendamento e acompanhamento dos primeiros dias.' },
        { icon: LifeBuoy, title: 'Suporte de verdade', text: 'Acompanhamento contínuo, com 99,9% de disponibilidade e um time que atende quando você precisa.' },
      ],
    },

    // ⚠️ PLACEHOLDER DE TESTE: foto de banco genérico + atribuição anônima (como nas páginas
    // de solução). Trocar por depoimento real e atribuído (foto + nome) quando o cliente enviar.
    testimonial: {
      quote:
        'Centralizamos o atendimento no WhatsApp e a diferença foi imediata: menos ligações perdidas e pacientes muito mais satisfeitos.',
      name: 'Diretora de Operações',
      role: 'Rede de clínicas',
      photo: '/assets/depoimentos/genericos/mulher-adulta-branca.webp',
    },

    faq: {
      title: 'Perguntas que toda ',
      titleAccent: 'clínica',
      titleTail: ' faz',
      ask: {
        placeholder: 'Tem uma dúvida sobre a sua clínica? Escreva aqui…',
        fallbackMessage: 'Gostaria de saber mais sobre as soluções da Zênite para clínicas.',
      },
      items: [
        { q: 'A IA atende no meu número de WhatsApp atual?', a: 'Sim. Usamos a API oficial da Meta: você mantém o número, com múltiplos atendentes e a IA respondendo e agendando 24h por dia.' },
        { q: 'Preciso trocar minha central telefônica?', a: 'Não necessariamente. O PABX em Nuvem funciona sem central física — ramais, URA e gravação com qualidade de operadora, escalando conforme a clínica cresce.' },
        { q: 'Os dados dos pacientes ficam seguros?', a: 'Sim. Todo o tratamento segue a LGPD, com criptografia, controle de acesso e histórico auditável — a Zênite atua como operadora dos dados.' },
        { q: 'A IA substitui a recepção?', a: 'Não. Ela resolve o repetitivo (dúvidas e agendamentos) e libera a recepção para o que exige atenção humana — o atendimento fica mais rápido, não impessoal.' },
        { q: 'Quanto tempo leva para implantar?', a: 'A migração costuma levar poucos dias, sem parar o atendimento. O diagnóstico gratuito traz o prazo e a proposta sob medida.' },
      ],
    },

    cta: {
      title: 'Pronto para uma clínica que atende melhor?',
      subtitle: 'Receba um diagnóstico gratuito e uma proposta sob medida para a sua clínica — sem compromisso.',
    },
  },

  'comercio-servicos': {
    name: 'Comércio & Serviços',
    nameSingular: 'negócio',

    hero: {
      eyebrow: 'Segmentos · Comércio & Serviços',
      titleLead: 'Tecnologia que faz o seu ',
      titleAccent: 'negócio vender mais',
      subtitle:
        'Atendimento por WhatsApp com IA, telefonia profissional, controle de acesso e ponto eletrônico em uma só parceira. Menos cliente perdido, mais operação sob controle — com quem entrega tecnologia há mais de 34 anos.',
      // ⚠️ PLACEHOLDER (Unsplash): PDV/varejo demonstrativo — trocar por foto real
      // de um cliente do segmento quando o cliente enviar.
      image: '/assets/segmentos/comercio-servicos-demo.webp',
      imageAlt: 'Atendente finalizando uma venda em um terminal de pagamento',
      pills: [
        { label: 'Atendimento com IA', className: '-left-4 top-[7%]' },
        { label: 'Telefonia profissional', className: '-right-4 top-[14%]' },
        { label: 'Controle de acesso', className: '-right-4 bottom-[12%]' },
        { label: 'Ponto eletrônico', className: '-left-4 bottom-[7%]' },
      ],
    },

    // Bento "em resumo" — panorama do valor em um olhar.
    summary: {
      eyebrow: 'Em resumo',
      titleLead: 'Um negócio inteiro, ',
      titleAccent: 'sob controle',
      // ⚠️ PLACEHOLDERS: fotos genéricas de equipe/atendimento — trocar por fotos
      // reais do segmento quando o cliente enviar.
      image: '/assets/solucoes/pabx-equipe.webp',
      imageAlt: 'Equipe de atendimento trabalhando com headsets em um escritório',
      imageVertical: '/assets/solucoes/pabx-atendente-vertical.webp',
      imageVerticalAlt: 'Atendente com headset falando com um cliente',
      metricA: { value: 70, suffix: '%', label: 'das dúvidas resolvidas pela IA, 24h por dia', note: 'sem ocupar a equipe' },
      metricB: { value: 40, suffix: '%', label: 'menos no tempo médio de atendimento' },
    },

    // "Por que a Zênite" em split (imagem + lista de features).
    why: {
      eyebrow: 'Por que a Zênite',
      titleLead: 'Feito para quem ',
      titleAccent: 'não pode parar',
      intro:
        'Do primeiro contato do cliente ao fechamento do caixa, uma só plataforma para vender mais, não perder atendimento e manter a operação segura — com gente de verdade do seu lado no dia a dia.',
      image: '/assets/solucoes/conciergia-equipe.webp',
      imageAlt: 'Equipe de atendimento em uma operação de comércio e serviços',
      items: [
        { icon: MessageCircle, title: 'Atendimento no WhatsApp com IA', text: 'A IA conversa, tira dúvidas e vende 24h por dia — a equipe para de repetir o mesmo e nenhum cliente fica sem resposta.' },
        { icon: PhoneCall, title: 'Telefonia profissional', text: 'Ramais, URA e gravação dão ao seu negócio cara de operadora, sem central física — e nenhuma ligação perdida.' },
        { icon: ShieldCheck, title: 'Acesso e segurança', text: 'Controle de acesso por biometria e monitoramento protegem estoque, caixa e áreas restritas — com histórico de tudo.' },
        { icon: ClipboardList, title: 'Jornada sob controle', text: 'Ponto eletrônico na nuvem, em conformidade com a legislação, com relatórios automáticos de frequência da equipe.' },
      ],
    },

    // Curadoria + hand-off. Atendimento + segurança + gestão do comércio.
    solutions: ['whatsapp-com-ia', 'pabx', 'guardia', 'avant-rh'],

    showcase: {
      titleLead: 'As soluções ideais para o seu ',
      titleAccent: 'negócio',
      subtitle: 'Combine conforme o porte e a rotina da sua operação — e aprofunde em cada página.',
    },

    // Processo de relacionamento em timeline.
    process: {
      eyebrow: 'Como trabalhamos',
      title: 'Do diagnóstico ao dia a dia, sem parar a operação',
      steps: [
        { icon: Search, title: 'Diagnóstico gratuito', text: 'Entendemos a rotina do negócio — volume de contatos, telefonia, acesso e equipe — e desenhamos a solução ideal.' },
        { icon: Wrench, title: 'Implantação sem transtorno', text: 'Configuração da IA, dos ramais, do controle de acesso e do ponto sem interromper as vendas.' },
        { icon: HandCoins, title: 'Operação assistida', text: 'Treinamento da equipe, ajuste dos fluxos de atendimento e acompanhamento dos primeiros dias.' },
        { icon: LifeBuoy, title: 'Suporte de verdade', text: 'Acompanhamento contínuo, com 99,9% de disponibilidade e um time que atende quando você precisa.' },
      ],
    },

    // ⚠️ PLACEHOLDER DE TESTE: foto de banco genérico + atribuição anônima (como nas
    // páginas de solução). Trocar por depoimento real e atribuído quando o cliente enviar.
    testimonial: {
      quote:
        'Centralizamos o atendimento no WhatsApp e a telefonia com a Zênite: paramos de perder cliente por ligação não atendida e a equipe rende muito mais.',
      name: 'Proprietário',
      role: 'Rede de lojas',
      photo: '/assets/depoimentos/genericos/homem-meia-idade-branco.webp',
    },

    faq: {
      title: 'Perguntas que todo ',
      titleAccent: 'negócio',
      titleTail: ' faz',
      ask: {
        placeholder: 'Tem uma dúvida sobre o seu negócio? Escreva aqui…',
        fallbackMessage: 'Gostaria de saber mais sobre as soluções da Zênite para comércio e serviços.',
      },
      items: [
        { q: 'A IA atende no meu número de WhatsApp atual?', a: 'Sim. Usamos a API oficial da Meta: você mantém o número, com múltiplos atendentes e a IA respondendo, qualificando e vendendo 24h por dia.' },
        { q: 'Preciso trocar minha central telefônica?', a: 'Não necessariamente. O PABX em Nuvem funciona sem central física — ramais, URA e gravação com qualidade de operadora, escalando conforme o negócio cresce.' },
        { q: 'Serve para quem tem mais de uma unidade?', a: 'Sim. Atendimento, telefonia, controle de acesso e ponto ficam centralizados e padronizados entre lojas, filiais e equipes.' },
        { q: 'O controle de acesso funciona junto com o ponto eletrônico?', a: 'Funciona. A mesma biometria pode registrar acesso e jornada, com histórico auditável e relatórios automáticos em conformidade com a legislação.' },
        { q: 'Quanto tempo leva para implantar?', a: 'A implantação costuma levar poucos dias, sem parar a operação. O diagnóstico gratuito traz o prazo e a proposta sob medida.' },
      ],
    },

    cta: {
      title: 'Pronto para um negócio que vende mais e perde menos?',
      subtitle: 'Receba um diagnóstico gratuito e uma proposta sob medida para o seu comércio ou serviço — sem compromisso.',
    },
  },
}

export const hasSegmentDetail = (id) =>
  Object.prototype.hasOwnProperty.call(segmentDetails, id)

export const segmentDetailPath = (id) => `${paths.segmentos}/${id}`
