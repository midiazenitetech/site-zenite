// Links e rotas reais do site zenite.tech — centralizados para reuso nas próximas páginas.
const SITE = 'https://www.zenite.tech'

export const site = SITE

// Caminhos internos do app (SPA). Usados pela navegação interna via <Link>.
// O que ainda não tem página interna (Blog) segue apontando para o site oficial.
export const paths = {
  home: '/',
  quemSomos: '/quem-somos',
  segmentos: '/segmentos',
  solucoes: '/solucoes',
  produtos: '/produtos',
  faleConosco: '/fale-conosco',
  trabalheConosco: '/trabalhe-conosco',
}

export const routes = {
  home: `${SITE}/`,
  quemSomos: `${SITE}/quem-somos`,
  segmentos: `${SITE}/segmentos`,
  solucoes: `${SITE}/solucoes`,
  produtos: `${SITE}/produtos`,
  blog: `${SITE}/blog`,
  faleConosco: `${SITE}/fale-conosco`,
  trabalheConosco: `${SITE}/trabalhe-conosco`,
  politicaPrivacidade: `${SITE}/politica-de-privacidade`,
}

export const solucoesRoutes = {
  multiatendimento: `${SITE}/solucoes/multiatendimento-e-chatbot`,
  pabx: `${SITE}/solucoes/pabx-em-nuvem`,
  controleAcesso: `${SITE}/solucoes/controle-de-acesso`,
  pontoEletronico: `${SITE}/solucoes/ponto-eletronico`,
  carregadorVeicular: `${SITE}/solucoes/carregador-veicular`,
  rastreamentoVeicular: `${SITE}/solucoes/rastreamento-veicular`,
  escolaSegura: `${SITE}/solucoes/escola-segura`,
  monitoramentoIdosos: `${SITE}/solucoes/monitoramento-de-idosos`,
  salaMultifuncional: `${SITE}/solucoes/sala-multifuncional`,
  consultoriaAtendimento: `${SITE}/solucoes/consultoria-atendimento-ao-cliente`,
}

export const segmentosRoutes = {
  comercioIndustrias: `${SITE}/segmentos/comercio-e-industrias`,
  consultoriosClinicas: `${SITE}/segmentos/consultorios-e-clinicas`,
  escolas: `${SITE}/segmentos/escolas`,
  academias: `${SITE}/segmentos/academias`,
  condominiosResidenciais: `${SITE}/segmentos/condominios-residenciais`,
  condominiosEmpresariais: `${SITE}/segmentos/condominios-empresariais`,
  frotaLogistica: `${SITE}/segmentos/frota-e-logistica-veicular`,
}

export const social = {
  instagram: 'https://www.instagram.com/zenite.tech/',
  facebook: 'https://www.facebook.com/zenitetech/',
  youtube: 'https://www.youtube.com/@ZeniteTech',
}

export const contato = {
  email: 'atendimento@zenite.tech',
  emailHref: 'mailto:atendimento@zenite.tech',
  telefone: '(83) 3044-2750',
  telefoneHref: 'tel:+558330442750',
  whatsapp:
    'https://wa.me/558330442750?text=Olá!%20Vim%20pelo%20site.%20Gostaria%20de%20saber%20mais%20informações%20sobre%20as%20soluções%20da%20Zênite%20Tech.',
}

// Link de WhatsApp da Zênite com mensagem pré-preenchida (ex.: dúvida do FAQ).
export const whatsappComTexto = (texto) => `https://wa.me/558330442750?text=${encodeURIComponent(texto)}`
