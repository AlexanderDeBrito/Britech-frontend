import { LUME_URL, ROUTES } from './contact';

export interface CaseItem {
  slug: string;
  title: string;
  /** Linha curta em mono acima do título. */
  category: string;
  description: string;
  /** O que foi entregue, em poucas palavras. */
  delivered: string[];
  status: 'no-ar' | 'em-producao';
  image?: { src: string; alt: string; width: number; height: number };
  /** Texto do marcador quando ainda falta a imagem. */
  imagePending?: string;
  /** Link externo (abre em nova aba). */
  link?: string;
  /** Página interna do case. */
  href?: string;
  /** Pendências que o Alexander precisa confirmar antes de publicar. */
  confirmar?: string[];
}

/**
 * Portfólio: só projetos reais e no ar. Nada de cliente, número ou logo
 * inventado; o que falta aparece marcado como [CONFIRMAR].
 */
export const CASES: CaseItem[] = [
  {
    slug: 'lume',
    title: 'Lume',
    category: 'Plataforma web · no ar',
    description:
      'Plataforma para agências criarem landing pages para os seus clientes, cada agência com a sua conta e acesso próprio.',
    delivered: ['Sistema web', 'Contas por agência', 'Login e cadastro'],
    status: 'no-ar',
    image: {
      src: '/images/portfolio/lume-960.webp',
      alt: 'Tela de entrada da Lume, com o login da agência',
      width: 960,
      height: 600,
    },
    link: LUME_URL,
    confirmar: ['Frase de apresentação da Lume'],
  },
  {
    slug: 'dr-chequetto',
    title: 'Dr. Chequetto',
    category: 'Site · no ar',
    description: 'Projeto no ar. A descrição do que foi entregue entra aqui assim que confirmada.',
    delivered: [],
    status: 'no-ar',
    imagePending: 'PRINT DO SITE DO DR. CHEQUETTO',
    confirmar: ['Área de atuação', 'O que foi entregue', 'Link do site', 'Autorização para mostrar o print'],
  },
  {
    slug: 'crm-renke',
    title: 'CRM Renke',
    category: 'Time de tecnologia · DAG em produção',
    description:
      'Implantação do DAG num CRM SaaS em produção: de 16h para 194h estimadas entregues por mês e ciclo mediano de 22 para 12 dias, com as pessoas decidindo nos pontos de controle.',
    delivered: ['Método DAG', 'Arquitetura SaaS', 'Revisão por vários modelos'],
    status: 'em-producao',
    image: {
      src: '/videos/dag-explainer-poster.webp',
      alt: 'Quadro do vídeo que explica o DAG, usado no CRM Renke',
      width: 1280,
      height: 720,
    },
    href: ROUTES.caseRenke,
  },
];
