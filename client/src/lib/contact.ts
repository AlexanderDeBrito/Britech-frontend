// Dados de contato centralizados: alterar aqui reflete no site inteiro.
export const CONTACT = {
  phoneDisplay: '(47) 99619-9446',
  phoneE164: '+5547996199446',
  email: 'contato@britechsolucoes.com',
  location: 'Blumenau, SC',
  linkedin: 'https://www.linkedin.com/company/britech-solucoes',
  instagram: 'https://www.instagram.com/britechsolucoes/',
  instagramHandle: '@britechsolucoes',
} as const;

/** Endereço público da Britech (rodapé, privacidade e JSON-LD). */
export const ADDRESS = {
  street: 'Rua República Argentina, 100',
  district: 'Ponta Aguda',
  city: 'Blumenau',
  region: 'SC',
  postalCode: '89050-100',
} as const;

/** Razão social do controlador dos dados (política de privacidade). */
export const LEGAL_NAME = 'ALEXANDER L DE BRITO LTDA';

/**
 * CNPJ: fica fora do site até o Alexander aprovar a publicação. Quando aprovar,
 * preencha aqui e ele aparece no rodapé e na política de privacidade.
 */
export const CNPJ: string | null = null;

export const WHATSAPP_NUMBER = '5547996199446';

/**
 * Ao enviar o formulário, abrir também o WhatsApp com a mensagem já escrita
 * (nome, empresa e desafio). O lead é gravado do mesmo jeito; isto só leva a
 * pessoa direto para a conversa. Mude para false para desligar.
 */
export const LEAD_ABRIR_WHATSAPP = true;

/** Mensagens prontas para o WhatsApp, por assunto. */
export const WHATSAPP_MESSAGES = {
  diagnostico: 'Olá! Vim pelo site da Britech e quero agendar o diagnóstico grátis.',
  geral: 'Olá! Vim pelo site da Britech e quero conversar sobre um projeto.',
  lume: 'Olá! Vim pelo site da Britech e quero conhecer a Lume para criar páginas de captação.',
  lumeAgencia: 'Olá! Tenho uma agência e quero conhecer a Lume para criar as páginas dos meus clientes.',
  allegro: 'Olá! Vim pelo site da Britech e quero conhecer o Allegro IA para o atendimento no WhatsApp.',
  segmentoClinica: 'Olá! Tenho uma clínica e quero automatizar agendamento e confirmação de consultas.',
  segmentoAgencia: 'Olá! Tenho uma agência e quero agilizar páginas de campanha e o atendimento dos leads.',
  segmentoDistribuidora: 'Olá! Tenho uma distribuidora/indústria e quero automatizar pedidos, conciliação e documentos.',
  segmentoServicos: 'Olá! Tenho uma empresa de serviços e quero automatizar triagem, orçamento e follow-up.',
  calculadora: 'Olá! Fiz a conta na calculadora do site e quero validar o caso no diagnóstico grátis.',
  times: 'Olá! Vim pelo site da Britech. Tenho um time de tecnologia e quero conversar sobre o DAG.',
  lancamentosTeste:
    'Olá! Tenho um escritório de contabilidade e quero testar o Razão (assistente de lançamentos) com 1 extrato (com os dados sensíveis cobertos).',
  lancamentosPreVenda:
    'Olá! Tenho um escritório de contabilidade e quero entrar na pré-venda do Razão (assistente de lançamentos).',
} as const;

/** Link simples, sem código de origem (use whatsappHref/handleWhatsappClick em lib/whatsapp). */
export function whatsappUrl(message: string = WHATSAPP_MESSAGES.diagnostico) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Links internos com barra final: é a URL que o Cloudflare Pages serve sem redirecionar. */
export const ROUTES = {
  home: '/',
  dag: '/dag/',
  servicos: '/servicos/',
  produtos: '/produtos/',
  produtoLancamentos: '/produtos/assistente-de-lancamentos/',
  produtoAllegro: '/produtos/allegro-ia/',
  produtoLume: '/produtos/lume/',
  cases: '/cases/',
  caseRenke: '/cases/crm-renke/',
  caseLume: '/cases/lume/',
  sobre: '/sobre/',
  diagnostico: '/diagnostico/',
  contato: '/contato/',
  privacidade: '/privacidade/',
} as const;

/** Agendamento: função do Cloudflare (functions/agendar.ts), não é rota do React. */
export const AGENDAR_URL = '/agendar?origem=site';

export const LUME_URL = 'https://lume.britechsolucoes.com';

/** Escudo IA: página própria, publicada fora deste projeto, no mesmo domínio. */
export const ESCUDO_URL = '/escudo-ia';
