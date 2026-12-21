import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'wouter';
import { BrowserFrame } from '@/components/BrowserFrame';
import { buttonClass } from '@/components/Button';
import { DiagnosticoCta } from '@/components/DiagnosticoCta';
import { PageHero } from '@/components/PageHero';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppLink';
import { LUME_URL, ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { LUME_FEATURES, LUME_STEPS } from '@/lib/lume';

/*
 * Regras desta página: sem preço e sem plano até o Alexander aprovar, sem
 * cliente ou número inventado. As provas são o case (/cases/lume/) e as telas
 * da própria plataforma.
 */

const FOR_WHO = [
  [
    'Agências de marketing e performance',
    'Que precisam de páginas de campanha e de captação para vários clientes, sem travar a fila de produção.',
  ],
  [
    'Agências que atendem saúde e serviços regulados',
    'Onde cada afirmação precisa ter fonte e a página passa por revisão antes de ir ao ar.',
  ],
  [
    'Times pequenos com muitos clientes',
    'Que querem entregar páginas com cara de site premium sem depender de um desenvolvedor para cada uma.',
  ],
];

export default function ProdutoLume() {
  return (
    <>
      <PageHero
        eyebrow="Produto · Lume · para agências"
        title="Páginas premium para os clientes da sua agência, montadas com IA e sem inventar nada"
        description="A Lume monta sites e landing pages a partir do material que o cliente já tem. A IA só usa o que está nos insumos, a guarda confere a página antes de publicar e o cliente aprova por um link de revisão."
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <DiagnosticoCta className={buttonClass('primary', 'lg')}>
              Quero a Lume na minha agência
              <ArrowRight size={18} aria-hidden="true" />
            </DiagnosticoCta>
            <WhatsAppLink message={WHATSAPP_MESSAGES.lumeAgencia} className={buttonClass('secondary', 'lg')}>
              <WhatsAppIcon size={18} className="text-whatsapp" />
              Falar sobre parceria
            </WhatsAppLink>
          </div>
        }
        aside={
          <BrowserFrame>
            <img
              src="/images/portfolio/lume-biblioteca.webp"
              alt="Biblioteca da Lume: a página da Clínica Sorriso Norte em prévia, com cor da marca, troca entre celular e computador e o relatório da guarda"
              width={1280}
              height={609}
              fetchPriority="high"
              className="w-full"
            />
          </BrowserFrame>
        }
      >
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {['Feita a partir do material do cliente', 'Revisão antes de publicar', 'Sem inventar conteúdo'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check size={16} aria-hidden="true" className="text-primary" />
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section labelledBy="para-quem-titulo">
        <SectionHeader
          id="para-quem-titulo"
          eyebrow="Para quem é"
          title="Feita para agências que entregam páginas para muitos clientes"
          lead="A agência continua dona do relacionamento e da decisão. A Lume tira o trabalho repetitivo de montar cada página do zero."
        />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {FOR_WHO.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="border-t border-border-strong pt-6">
              <h3 className="mb-3 text-lg">{t}</h3>
              <p className="text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="como-titulo">
        <SectionHeader
          id="como-titulo"
          eyebrow="Como funciona"
          title="Do material do cliente à página no ar"
          lead="Três passos, com a agência decidindo o que vai ao ar."
        />
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {LUME_STEPS.map(({ title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-3 mt-4">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {LUME_FEATURES.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-2 text-base">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="case-titulo">
        <div className="grid gap-10 rounded-2xl border border-border-strong bg-card p-7 md:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="mb-4 font-mono text-xs text-primary">Case</p>
            <h2 id="case-titulo" className="mb-4 text-h2">
              Veja páginas geradas na Lume
            </h2>
            <p className="text-lead text-muted-foreground">
              No case, a página de referência da Clínica Sorriso Norte e o site do Dr. Thiago Chequetto, cirurgião
              facial em São Paulo, ajustado às regras de publicidade médica do CFM.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href={ROUTES.caseLume} className={buttonClass('primary', 'lg')}>
              Ver o case da Lume
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={LUME_URL} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary', 'lg')}>
              Entrar na Lume
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </div>
      </Section>

      <ContactBlock
        formName="lume-agencia-rodape"
        title="Quer oferecer páginas assim aos clientes da sua agência?"
        text="Conte como a sua agência produz páginas hoje. No diagnóstico grátis a gente mostra a Lume funcionando e conversa sobre a parceria."
        whatsappMessage={WHATSAPP_MESSAGES.lumeAgencia}
      />
    </>
  );
}
