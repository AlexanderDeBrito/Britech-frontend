// Dados de contato centralizados: alterar aqui reflete no site inteiro.
export const CONTACT = {
  phoneDisplay: '(47) 99619-9446',
  phoneE164: '+5547996199446',
  email: 'contato@britechsolucoes.com',
  location: 'Blumenau, SC',
  linkedin: 'https://www.linkedin.com/company/britech-solucoes',
} as const;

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
  cases: '/cases/',
  caseRenke: '/cases/crm-renke/',
  caseLume: '/cases/lume/',
  sobre: '/sobre/',
  diagnostico: '/diagnostico/',
  contato: '/contato/',
  privacidade: '/privacidade/',
} as const;

export const LUME_URL = 'https://lume.britechsolucoes.com';
