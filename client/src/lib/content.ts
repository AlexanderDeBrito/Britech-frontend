// Textos repetidos em mais de uma página.

import { WHATSAPP_MESSAGES } from './contact';

/* -------------------------------------------------------------------------- */
/* Headline da home                                                            */
/* -------------------------------------------------------------------------- */

export interface Headline {
  title: string;
  subtitle: string;
}

/**
 * Opções de headline da home. A que vai ao ar é HEADLINE_ATIVA.
 *
 * AGUARDA APROVAÇÃO DO ALEXANDER: as opções A, B e C são propostas. Enquanto
 * ele não escolher, o site continua com a "atual". Para publicar uma delas,
 * troque HEADLINE_ATIVA para 'a', 'b' ou 'c'.
 */
export const HEADLINES = {
  atual: {
    title: 'Sistemas, sites e automações com IA para a sua empresa',
    subtitle:
      'Criamos o software que a sua empresa precisa para vender e atender melhor, sem planilha e sem retrabalho. Com IA que segue regra, não inventa e chama o time quando precisa.',
  },
  a: {
    title: 'Quanto a sua empresa perde por mês com lead sem resposta e tarefa manual?',
    subtitle:
      'A gente encontra onde está o dinheiro parado e constrói o sistema, o site ou a automação que resolve. Com IA que segue regra, não inventa e chama o time quando precisa.',
  },
  b: {
    title: 'Lead sem resposta e tarefa manual custam caro. A gente resolve os dois',
    subtitle:
      'Atendimento no WhatsApp na hora, follow-up que ninguém esquece e menos planilha na rotina. Sistemas, sites e automações com IA que segue regra, não inventa e chama o time quando precisa.',
  },
  c: {
    title: 'Pare de perder venda por demora no WhatsApp e retrabalho na planilha',
    subtitle:
      'Cada lead esquecido e cada hora copiando dado de um lugar para outro sai do seu faturamento. A Britech automatiza isso com IA que segue regra, não inventa e chama o time quando precisa.',
  },
} satisfies Record<string, Headline>;

export const HEADLINE_ATIVA: keyof typeof HEADLINES = 'atual';

/* -------------------------------------------------------------------------- */
/* Método                                                                      */
/* -------------------------------------------------------------------------- */

export const METHOD_NAME = 'Método circuito';

/** Etapas do trabalho com empresas (home, serviços, diagnóstico). */
export const STEPS = [
  {
    title: 'Diagnóstico grátis',
    text: 'Uma conversa para entender o seu processo e onde está o gargalo. Sem custo e sem compromisso.',
  },
  {
    title: 'Proposta por escrito',
    text: 'Escopo, prazo e investimento claros antes de começar, para você decidir com calma.',
  },
  {
    title: 'Implantação em etapas',
    text: 'Construímos em etapas curtas. Você testa e aprova cada entrega antes da próxima.',
  },
  {
    title: 'Operação acompanhada',
    text: 'Depois de no ar, a gente monitora o que foi feito e evolui todo mês com você: ajustes, melhorias e novas regras conforme a empresa muda.',
  },
];

/* -------------------------------------------------------------------------- */
/* Segmentos                                                                   */
/* -------------------------------------------------------------------------- */

export interface Segment {
  slug: string;
  name: string;
  pain: string;
  /** O que a Britech automatiza ou constrói para esse segmento. */
  build: string[];
  whatsappMessage: string;
}

export const SEGMENTS: Segment[] = [
  {
    slug: 'clinicas',
    name: 'Clínicas e consultórios',
    pain: 'Recepção presa no WhatsApp marcando, confirmando e remarcando, e cadeira vazia quando o paciente falta.',
    build: [
      'Agendamento e confirmação de consulta no WhatsApp',
      'Orientação de preparo de exame enviada antes do horário',
      'Aviso de falta e reencaixe de horário',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.segmentoClinica,
  },
  {
    slug: 'agencias',
    name: 'Agências',
    pain: 'Cada campanha pede uma página nova, e os leads dos clientes esfriam esperando resposta.',
    build: [
      'Páginas de campanha montadas com IA a partir do material do cliente',
      'Revisão e aprovação do cliente antes de publicar',
      'Primeiro atendimento dos leads no WhatsApp',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.segmentoAgencia,
  },
  {
    slug: 'distribuidoras',
    name: 'Distribuidoras e indústria',
    pain: 'Pedido chegando por WhatsApp e e-mail, digitado à mão no sistema, e conferência de documento no fim do dia.',
    build: [
      'Pedidos recebidos e lançados no sistema sem redigitar',
      'Conciliação de pagamentos e notas',
      'Leitura e conferência de documentos',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.segmentoDistribuidora,
  },
  {
    slug: 'servicos',
    name: 'Empresas de serviços',
    pain: 'Pedido de orçamento sem resposta no mesmo dia e follow-up que depende de alguém lembrar.',
    build: [
      'Triagem do pedido no WhatsApp, com as perguntas certas',
      'Orçamento montado a partir das regras da empresa',
      'Follow-up automático até a pessoa responder',
    ],
    whatsappMessage: WHATSAPP_MESSAGES.segmentoServicos,
  },
];

/* -------------------------------------------------------------------------- */
/* Com ou sem API                                                              */
/* -------------------------------------------------------------------------- */

export const INTEGRATION_PATHS = [
  {
    tag: 'Tem API',
    title: 'Integramos com o sistema que você já usa',
    text: 'Quando o sistema tem API, a automação conversa direto com ele: lê pedidos, agenda, estoque ou cadastro e grava o resultado no lugar certo.',
  },
  {
    tag: 'Não tem API',
    title: 'Operamos na tela, com monitoramento',
    text: 'Quando o sistema não tem API, a automação usa a tela como uma pessoa usaria, e a gente monitora cada execução para saber na hora se algo mudou.',
  },
  {
    tag: 'Não existe ou não serve',
    title: 'Construímos o sistema sob medida',
    text: 'Quando o sistema não existe ou trava a empresa, a Britech constrói um do jeito que vocês trabalham, já pronto para automação e IA.',
  },
];
