import { ROUTES } from './contact';

export interface CaseItem {
  slug: string;
  title: string;
  /** Linha curta em mono acima do título. */
  category: string;
  description: string;
  /** O que foi entregue, em poucas palavras. */
  delivered: string[];
  status: 'no-ar' | 'em-producao' | 'em-desenvolvimento';
  /** Ilustração feita com os tokens do site, para projeto que ainda não tem tela pública. */
  illustration?: 'whatsapp';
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
 * Portfólio: só projetos reais. O que ainda está em construção aparece como em desenvolvimento. Nada de cliente, número ou logo
 * inventado; o que falta aparece marcado como [CONFIRMAR].
 */
export const CASES: CaseItem[] = [
  {
    slug: 'lume',
    title: 'Lume',
    category: 'Plataforma web · no ar',
    description:
      'Plataforma que monta sites e landing pages com IA a partir do material de cada cliente, e confere tudo antes de publicar. No case, a página da Clínica Sorriso Norte e uma vitrine de conceitos demonstrativos.',
    delivered: ['Sistema web', 'Páginas com IA', 'Guarda antes de publicar'],
    status: 'no-ar',
    image: {
      src: '/images/portfolio/lume-biblioteca.webp',
      alt: 'Biblioteca da Lume com a página da Clínica Sorriso Norte e o relatório da guarda ao lado',
      width: 1280,
      height: 609,
    },
    href: ROUTES.caseLume,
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
  {
    slug: 'whatsapp-inteligente',
    title: 'WhatsApp inteligente',
    category: 'Agente de IA · em desenvolvimento',
    description:
      'Um agente que responde os leads no WhatsApp sozinho, qualifica antes de passar para o time e chama uma pessoa quando precisa. Está sendo construído dentro do CRM Renke.',
    delivered: ['Agente de IA', 'WhatsApp', 'Passagem para humano'],
    status: 'em-desenvolvimento',
    illustration: 'whatsapp',
  },
];
