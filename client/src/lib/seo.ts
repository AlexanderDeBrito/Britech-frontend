import { CASES } from './cases';
import { ADDRESS, CONTACT, LEGAL_NAME } from './contact';
import { FAQ, HOME_FAQ, type FaqItem } from './faq';
import { LANCAMENTOS, LANCAMENTOS_FAQ, PRODUCTS, RAZAO_SHOTS, RAZAO_SHOT_CAPTION, RAZAO_TEASER, RAZAO_VIDEO, type RazaoVideo } from './products';
import { DAG_VIDEO } from './dag';

/** Identidade do site — fonte única para meta tags, JSON-LD e sitemap. */
export const SITE = {
  url: 'https://britechsolucoes.com',
  name: 'Britech',
  legalName: 'Britech Soluções',
  /** Razão social registrada (JSON-LD). */
  registeredName: LEGAL_NAME,
  tagline: 'Sistemas, sites e automações com IA para pequenas e médias empresas.',
  locale: 'pt_BR',
  lang: 'pt-BR',
  ogImage: '/og-image.png',
  themeColor: '#090B10',
  foundingYear: '2023',
  city: 'Blumenau',
  region: 'SC',
  regionName: 'Santa Catarina',
  country: 'BR',
  postalCode: ADDRESS.postalCode,
  latitude: -26.9194,
  longitude: -49.0661,
} as const;

/**
 * URL absoluta com barra final. O Cloudflare Pages serve `sobre/index.html` em
 * `/sobre/` e responde 308 para `/sobre`; canonical, og:url e sitemap precisam
 * apontar para a URL final, não para o redirect.
 */
export const absoluteUrl = (path: string) => {
  if (path.startsWith('http')) return path;
  const clean = path.replace(/\/+$/, '');
  if (clean === '') return `${SITE.url}/`;
  // Arquivos (logo.png, og-image.png…) não ganham barra.
  return /\.[a-z0-9]+$/i.test(clean) ? `${SITE.url}${clean}` : `${SITE.url}${clean}/`;
};

export interface PageSeo {
  path: string;
  /** <title> completo — mantenha até ~60 caracteres para não truncar na SERP. */
  title: string;
  /** meta description — alvo de 150-160 caracteres. */
  description: string;
  keywords: string[];
  /** Trilha de navegação (a home é adicionada automaticamente). */
  breadcrumb?: { name: string; path: string }[];
  /** Nós extras do @graph do JSON-LD desta página. */
  graph?: () => Record<string, unknown>[];
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
  /** Imagem de compartilhamento própria (1200×630); padrão: SITE.ogImage. */
  ogImage?: string;
  ogImageAlt?: string;
  /** Fora do sitemap e marcada como noindex (ex.: 404). */
  noindex?: boolean;
}

const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const FOUNDER_ID = `${SITE.url}/#alexander-brito`;

/** Atendimento remoto para todo o Brasil, com base em Blumenau (SC). */
const AREA_SERVED = [{ '@type': 'Country', name: 'Brasil' }];

export const SERVICES_CATALOG = [
  {
    name: 'Sistemas sob medida',
    description:
      'Sistemas web feitos do jeito que a empresa trabalha: pedidos, orçamentos, agenda, atendimento, estoque, financeiro e painéis, integrados ao WhatsApp e a meios de pagamento.',
  },
  {
    name: 'Criação de sites',
    description:
      'Sites e páginas de campanha rápidos, fáceis de achar no Google e feitos para virar conversa no WhatsApp, com medição da origem de cada contato.',
  },
  {
    name: 'Automações com IA',
    description:
      'Atendimento, triagem e tarefas repetitivas feitos por IA que segue as regras da empresa, não inventa resposta e passa para uma pessoa quando precisa.',
  },
  {
    name: 'Implantação do DAG — Desenvolvimento Autônomo Governado',
    description:
      'Para times de tecnologia: agentes de IA executam a tarefa inteira (especificação, código, 4 revisões independentes, deploy e testes com revert automático) e as pessoas decidem nos gates.',
  },
];

export function founderNode(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Alexander Brito',
    image: absoluteUrl('/images/alexander-brito-2026.webp'),
    jobTitle: 'Fundador e arquiteto de software',
    worksFor: { '@id': ORGANIZATION_ID },
    knowsAbout: [
      'Arquitetura de software',
      'SaaS B2B',
      'Desenvolvimento acelerado por IA',
      'Automação com IA',
      'Sistemas de pagamento',
    ],
  };
}

/** Organização/negócio local — o nó mais importante para o Google entender quem é a Britech. */
export function organizationNode(): Record<string, unknown> {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    legalName: SITE.registeredName,
    alternateName: SITE.legalName,
    url: SITE.url,
    description:
      'Empresa de desenvolvimento de software de Blumenau (SC) que cria sistemas, sites e automações com IA para pequenas e médias empresas, com IA que segue regra, não inventa e chama o time quando precisa. Também implanta o DAG (Desenvolvimento Autônomo Governado) em times de tecnologia e desenvolve o Razão, assistente de lançamentos de extrato para escritórios contábeis.',
    slogan: SITE.tagline,
    foundingDate: SITE.foundingYear,
    founder: { '@id': FOUNDER_ID },
    email: CONTACT.email,
    telephone: CONTACT.phoneE164,
    image: absoluteUrl(SITE.ogImage),
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo.png'),
      width: 512,
      height: 512,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${ADDRESS.street} - ${ADDRESS.district}`,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.latitude,
      longitude: SITE.longitude,
    },
    areaServed: AREA_SERVED,
    knowsLanguage: ['pt-BR'],
    sameAs: [CONTACT.linkedin, CONTACT.instagram],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONTACT.phoneE164,
        email: CONTACT.email,
        areaServed: 'BR',
        availableLanguage: ['Portuguese'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços e produtos da Britech',
      itemListElement: [
        ...SERVICES_CATALOG.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.name,
            description: s.description,
            provider: { '@id': ORGANIZATION_ID },
            areaServed: AREA_SERVED,
          },
        })),
        ...PRODUCTS.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@id': `${absoluteUrl(p.href)}#software` },
        })),
      ],
    },
  };
}

export function websiteNode(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: `${SITE.name}: sistemas, sites e automações com IA para pequenas e médias empresas.`,
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: SITE.lang,
  };
}

function breadcrumbNode(page: PageSeo): Record<string, unknown> {
  const trail = [{ name: 'Início', path: '/' }, ...(page.breadcrumb ?? [])];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(page.path)}#breadcrumb`,
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function webPageNode(page: PageSeo): Record<string, unknown> {
  return {
    '@type': 'WebPage',
    '@id': `${absoluteUrl(page.path)}#webpage`,
    url: absoluteUrl(page.path),
    name: page.title,
    description: page.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    inLanguage: SITE.lang,
    breadcrumb: { '@id': `${absoluteUrl(page.path)}#breadcrumb` },
  };
}

function faqNode(path: string, items: FaqItem[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** VideoObject de um vídeo do Razão. */
function videoNode(video: RazaoVideo, id: string) {
  return {
    '@type': 'VideoObject',
    '@id': id,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absoluteUrl(video.thumbnail)],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: absoluteUrl(video.src),
    inLanguage: SITE.lang,
    width: video.width,
    height: video.height,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/** Produto próprio. Sem `offers`: o preço ainda não foi definido. */
function softwareNode(): Record<string, unknown> {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${absoluteUrl(LANCAMENTOS.href)}#software`,
    name: LANCAMENTOS.name,
    image: absoluteUrl('/images/produtos/razao-revisao-1600.webp'),
    screenshot: Object.values(RAZAO_SHOTS).map((s) => ({
      '@type': 'ImageObject',
      url: absoluteUrl(`/images/produtos/${s.file}-1600.webp`),
      caption: `${s.alt} (${RAZAO_SHOT_CAPTION})`,
      width: s.width,
      height: s.height,
    })),
    alternateName: ['Assistente de Lançamentos', LANCAMENTOS.descriptor],
    url: absoluteUrl(LANCAMENTOS.href),
    description: LANCAMENTOS.summary,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Contabilidade',
    operatingSystem: 'Web',
    inLanguage: SITE.lang,
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Escritórios contábeis de pequeno e médio porte, com até 30 pessoas',
    },
    creator: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

const page = (
  path: string,
  crumbs: string[],
  rest: Omit<PageSeo, 'path' | 'breadcrumb'>,
  crumbPaths: string[] = [path],
): PageSeo => ({
  path,
  breadcrumb: crumbs.map((name, i) => ({ name, path: crumbPaths[i] })),
  ...rest,
});

export const PAGES: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: 'Britech: sistemas, sites e automações com IA em Blumenau',
    description:
      'Sistemas sob medida, sites e automações com IA para pequenas e médias empresas. IA que segue regra, não inventa e chama o time. Diagnóstico grátis.',
    keywords: [
      'sistema sob medida',
      'desenvolvimento de software blumenau',
      'empresa de software para pequenas empresas',
      'automação com ia',
      'atendimento whatsapp com ia',
      'criação de sites blumenau',
    ],
    changefreq: 'weekly',
    priority: 1.0,
    graph: () => [faqNode('/', HOME_FAQ)],
  },
  '/dag': page('/dag', ['Serviços', 'DAG'], {
    title: 'DAG — Desenvolvimento Autônomo Governado | Britech',
    description:
      'Agentes de IA fazem a tarefa inteira: spec, código, 4 revisões independentes, deploy e testes com revert automático. Pessoas decidem nos gates. Conheça o DAG.',
    keywords: [
      'dag desenvolvimento autônomo governado',
      'agentes de ia para desenvolvimento de software',
      'governança de ia no desenvolvimento',
      'code review com ia',
      'desenvolvimento acelerado por ia',
    ],
    changefreq: 'monthly',
    priority: 0.95,
    graph: () => [
      {
        '@type': 'Service',
        '@id': `${SITE.url}/dag/#service`,
        name: 'DAG — Desenvolvimento Autônomo Governado',
        serviceType: 'Implantação de desenvolvimento acelerado por IA',
        description: SERVICES_CATALOG[3].description,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: AREA_SERVED,
      },
      faqNode('/dag', FAQ),
      ...(DAG_VIDEO
        ? [
            {
              '@type': 'VideoObject',
              '@id': `${SITE.url}/dag/#video`,
              name: DAG_VIDEO.title,
              description: DAG_VIDEO.description,
              thumbnailUrl: [absoluteUrl(DAG_VIDEO.thumbnail)],
              uploadDate: DAG_VIDEO.uploadDate,
              duration: DAG_VIDEO.duration,
              contentUrl: absoluteUrl(DAG_VIDEO.src),
              inLanguage: SITE.lang,
              width: DAG_VIDEO.width,
              height: DAG_VIDEO.height,
              publisher: { '@id': ORGANIZATION_ID },
            },
          ]
        : []),
    ],
  }, ['/servicos', '/dag']),
  '/servicos': page('/servicos', ['Serviços'], {
    title: 'Sistemas sob medida, sites e automações com IA | Britech',
    description:
      'Sistemas web do jeito que a sua empresa trabalha, sites que trazem cliente e automações com IA que seguem regra. Para pequenas e médias empresas de todo o Brasil.',
    keywords: [
      'sistema sob medida para empresas',
      'desenvolvimento de sistemas web',
      'criação de sites para empresas',
      'automação de atendimento com ia',
      'chatbot whatsapp com regras',
    ],
    changefreq: 'monthly',
    priority: 0.9,
    graph: () =>
      SERVICES_CATALOG.slice(0, 3).map((s) => ({
        '@type': 'Service',
        name: s.name,
        description: s.description,
        serviceType: s.name,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: AREA_SERVED,
      })),
  }),
  '/produtos': page('/produtos', ['Produtos'], {
    title: 'Produtos Britech: Allegro IA, Lume, Escudo IA e Razão',
    description:
      'Produtos próprios da Britech: Allegro IA no atendimento de WhatsApp, Lume para agências criarem páginas com IA, Escudo IA para governança e o Razão.',
    keywords: [
      'produtos britech',
      'atendimento whatsapp com ia',
      'landing page com ia para agências',
      'software para escritório de contabilidade',
      'classificação de extrato bancário',
      'automação contábil com ia',
    ],
    changefreq: 'monthly',
    priority: 0.9,
    graph: () => [
      {
        '@type': 'ItemList',
        '@id': `${SITE.url}/produtos/#list`,
        name: 'Produtos da Britech',
        itemListElement: PRODUCTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(p.href),
          name: p.name,
        })),
      },
      ...(RAZAO_TEASER ? [videoNode(RAZAO_TEASER, `${SITE.url}/produtos/#video-razao`)] : []),
    ],
  }),
  '/produtos/assistente-de-lancamentos': page(
    '/produtos/assistente-de-lancamentos',
    ['Produtos', 'Razão'],
    {
      title: 'Razão: lançamentos de extrato para contadores | Britech',
      description:
        'Razão (nome provisório): suba o extrato em PDF, foto ou OFX e receba os lançamentos no plano de contas do cliente, com a confiança de cada um. Em validação.',
      ogImage: '/images/produtos/og-razao.png',
      ogImageAlt: 'Razão, assistente de lançamentos de extrato da Britech: tela de revisão do protótipo, com dados fictícios',
      keywords: [
        'classificação de extrato bancário',
        'lançamento de extrato contábil',
        'extrato para lançamento contábil',
        'software para escritório de contabilidade',
      ],
      changefreq: 'monthly',
      priority: 0.9,
      graph: () => [
        softwareNode(),
        faqNode('/produtos/assistente-de-lancamentos', LANCAMENTOS_FAQ),
        ...(RAZAO_VIDEO ? [videoNode(RAZAO_VIDEO, `${absoluteUrl(LANCAMENTOS.href)}#video`)] : []),
      ],
    },
    ['/produtos', '/produtos/assistente-de-lancamentos'],
  ),
  '/produtos/allegro-ia': page(
    '/produtos/allegro-ia',
    ['Produtos', 'Allegro IA'],
    {
      title: 'Allegro IA: atendimento no WhatsApp com IA que segue regra | Britech',
      description:
        'Allegro IA atende e faz a triagem do WhatsApp com persona humanizada, segue as regras da empresa e chama o time com o resumo da conversa. Diagnóstico grátis.',
      keywords: ['atendimento whatsapp com ia', 'chatbot whatsapp para empresas', 'triagem de leads whatsapp', 'allegro ia'],
      changefreq: 'monthly',
      priority: 0.9,
      graph: () => [
        {
          '@type': 'Service',
          '@id': `${SITE.url}/produtos/allegro-ia/#service`,
          name: 'Allegro IA',
          serviceType: 'Atendimento e triagem no WhatsApp com IA',
          description:
            'Atendimento e triagem de conversas no WhatsApp com persona humanizada, seguindo as regras da empresa, qualificando o contato e passando para o time com o resumo da conversa.',
          provider: { '@id': ORGANIZATION_ID },
          areaServed: AREA_SERVED,
        },
      ],
    },
    ['/produtos', '/produtos/allegro-ia'],
  ),
  '/produtos/lume': page(
    '/produtos/lume',
    ['Produtos', 'Lume'],
    {
      title: 'Lume para agências: páginas premium com IA, sem inventar | Britech',
      description:
        'A Lume monta sites e landing pages para os clientes da sua agência a partir do material deles, com revisão antes de publicar e sem inventar conteúdo.',
      keywords: ['landing page com ia para agências', 'criar landing page com ia', 'plataforma de páginas para agências', 'lume'],
      changefreq: 'monthly',
      priority: 0.9,
      graph: () => [
        {
          '@type': 'SoftwareApplication',
          '@id': `${SITE.url}/produtos/lume/#software`,
          name: 'Lume',
          url: absoluteUrl('/produtos/lume'),
          image: absoluteUrl('/images/portfolio/lume-biblioteca.webp'),
          description:
            'Plataforma para agências montarem sites e landing pages com IA a partir do material de cada cliente, com conferência antes de publicar e aprovação por link de revisão.',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: SITE.lang,
          audience: { '@type': 'BusinessAudience', audienceType: 'Agências de marketing' },
          creator: { '@id': ORGANIZATION_ID },
          publisher: { '@id': ORGANIZATION_ID },
        },
      ],
    },
    ['/produtos', '/produtos/lume'],
  ),
  '/cases': page('/cases', ['Portfólio'], {
    title: 'Portfólio: projetos no ar | Britech',
    description:
      'Sistemas e sites que a Britech construiu e que estão no ar, como a plataforma Lume, e o case do CRM Renke: de 16h para 194h estimadas entregues por mês com o DAG.',
    keywords: ['portfólio britech', 'projetos de software', 'case crm renke', 'sistemas web no ar'],
    changefreq: 'monthly',
    priority: 0.8,
    graph: () => [
      {
        '@type': 'ItemList',
        '@id': `${SITE.url}/cases/#list`,
        name: 'Portfólio da Britech',
        itemListElement: CASES.filter((c) => !c.confirmar?.length || c.link || c.href).map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: c.title,
            description: c.description,
            about: c.category,
            creator: { '@id': ORGANIZATION_ID },
            ...(c.href ? { url: absoluteUrl(c.href) } : c.link ? { url: c.link } : {}),
          },
        })),
      },
    ],
  }),
  '/cases/crm-renke': page(
    '/cases/crm-renke',
    ['Portfólio', 'CRM Renke'],
    {
      title: 'Case CRM Renke: 12× mais horas entregues com o DAG | Britech',
      description:
        'Como o DAG levou o CRM Renke de 16h para 194h estimadas entregues por mês e cortou o ciclo mediano de 22 para 12 dias, com pessoas decidindo nos gates.',
      keywords: ['case dag', 'crm renke', 'produtividade com agentes de ia', 'resultados dag'],
      changefreq: 'monthly',
      priority: 0.85,
      graph: () => [
        {
          '@type': 'Article',
          '@id': `${SITE.url}/cases/crm-renke/#article`,
          headline: 'Case CRM Renke: o DAG em produção',
          inLanguage: SITE.lang,
          author: { '@id': FOUNDER_ID },
          publisher: { '@id': ORGANIZATION_ID },
          about: { '@id': `${SITE.url}/dag/#service` },
          datePublished: '2026-09-30',
        },
      ],
    },
    ['/cases', '/cases/crm-renke'],
  ),
  '/cases/lume': page(
    '/cases/lume',
    ['Portfólio', 'Lume'],
    {
      title: 'Case Lume: sites e landing pages com IA, sem inventar nada | Britech',
      description:
        'Como a Lume monta sites e landing pages com IA a partir do material de cada cliente e confere tudo antes de publicar. Páginas geradas: Clínica Sorriso Norte e uma vitrine de conceitos demonstrativos.',
      keywords: ['lume', 'landing page com ia', 'criar páginas de captação', 'conceitos de site premium', 'case lume'],
      changefreq: 'monthly',
      priority: 0.8,
      graph: () => [
        {
          '@type': 'Article',
          '@id': `${SITE.url}/cases/lume/#article`,
          headline: 'Case Lume: páginas de captação montadas com IA',
          inLanguage: SITE.lang,
          author: { '@id': FOUNDER_ID },
          publisher: { '@id': ORGANIZATION_ID },
          image: absoluteUrl('/images/portfolio/lume-biblioteca.webp'),
          datePublished: '2026-12-16',
        },
      ],
    },
    ['/cases', '/cases/lume'],
  ),
  '/sobre': page('/sobre', ['Sobre'], {
    title: 'Sobre a Britech e quem conduz: Alexander Brito',
    description:
      'Empresa de software fundada em 2023 em Blumenau (SC). Sistemas, sites e automações com IA, conduzidos por Alexander Brito, em engenharia de software desde 2018.',
    keywords: ['sobre a britech', 'alexander brito', 'empresa de software blumenau'],
    changefreq: 'monthly',
    priority: 0.7,
    graph: () => [{ '@type': 'AboutPage', '@id': `${SITE.url}/sobre/#about` }, founderNode()],
  }),
  '/diagnostico': page('/diagnostico', ['Diagnóstico'], {
    title: 'Diagnóstico grátis para a sua empresa | Britech',
    description:
      'Conte como a sua empresa funciona e saia sabendo o que dá para resolver com sistema, site ou automação com IA. Grátis, sem compromisso, resposta em 1 dia útil.',
    keywords: ['diagnóstico grátis software', 'consultoria de sistemas para empresas', 'automação para pequenas empresas'],
    changefreq: 'monthly',
    priority: 0.9,
  }),
  '/contato': page('/contato', ['Contato'], {
    title: 'Contato | Fale com a Britech',
    description: `Fale com a Britech pelo formulário, pelo WhatsApp ${CONTACT.phoneDisplay} ou pelo e-mail ${CONTACT.email}. Resposta em até 1 dia útil.`,
    keywords: ['contato britech', 'agendar diagnóstico grátis', 'empresa de software blumenau contato'],
    changefreq: 'yearly',
    priority: 0.7,
    graph: () => [
      {
        '@type': 'ContactPage',
        '@id': `${SITE.url}/contato/#contact`,
        mainEntity: { '@id': ORGANIZATION_ID },
      },
    ],
  }),
  '/privacidade': page('/privacidade', ['Privacidade'], {
    title: 'Política de Privacidade (LGPD) | Britech',
    description:
      'Como a Britech Soluções trata os dados do site e do formulário de contato, com base na LGPD: cookies, origem do contato, finalidade, base legal e direitos.',
    keywords: [],
    changefreq: 'yearly',
    priority: 0.3,
  }),
  '/404': {
    path: '/404',
    title: 'Página não encontrada | Britech',
    description: 'A página que você procura não existe ou foi movida.',
    keywords: [],
    changefreq: 'yearly',
    priority: 0.1,
    noindex: true,
  },
};

/** Rotas indexáveis, na ordem em que entram no sitemap. */
export const INDEXABLE_PATHS = Object.values(PAGES)
  .filter((p) => !p.noindex)
  .map((p) => p.path);

/**
 * Páginas do mesmo domínio publicadas fora deste projeto. Entram no sitemap,
 * mas não são pré-renderizadas aqui.
 */
export const EXTERNAL_SITEMAP_PAGES = [
  { path: '/escudo-ia', changefreq: 'monthly', priority: 0.7 },
] as const;

export const getPageSeo = (path: string): PageSeo => {
  const clean = path.replace(/\/+$/, '') || '/';
  return PAGES[clean] ?? PAGES['/404'];
};

/** Monta o @graph completo do JSON-LD de uma página. */
export function buildJsonLd(page: PageSeo) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      websiteNode(),
      webPageNode(page),
      breadcrumbNode(page),
      ...(page.graph?.() ?? []),
    ],
  };
}
