import { ArrowRight, Linkedin, MapPin } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { ContactBlock, Eyebrow, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { CONTACT, ROUTES } from '@/lib/contact';

const FACTS = [
  ['2018', 'início de Alexander Brito na engenharia de software'],
  ['8 empresas', 'na trajetória, incluindo pagamentos e SaaS de saúde'],
  ['2023', 'fundação da Britech, em Blumenau (SC)'],
  ['Brasil', 'atendimento remoto em todo o país'],
];

const PRINCIPLES = [
  {
    title: 'IA com regra',
    text: 'Automação só faz o que foi combinado. Decisão que envolve dinheiro, exceção ou cliente insatisfeito continua com as pessoas.',
  },
  {
    title: 'Sem caixa-preta',
    text: 'O que construímos é documentado e explicado em linguagem simples. Você sabe o que foi feito e por quê.',
  },
  {
    title: 'Medir antes e depois',
    text: 'Começamos pelos números da própria empresa (tempo, pedidos, contatos) para saber se o que fizemos funcionou.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Sobre a Britech"
        title="Uma empresa de software pequena de propósito"
        description="A Britech é uma empresa de desenvolvimento de software de Blumenau (SC), fundada em 2023. Criamos sistemas, sites e automações com IA para pequenas e médias empresas, e atendemos também times de tecnologia e escritórios de contabilidade."
      />

      <Section labelledBy="quem-titulo">
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <picture className="block aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-border">
              <source type="image/webp" srcSet="/images/alexander-brito.webp 1x, /images/alexander-brito@2x.webp 2x" />
              <img
                src="/images/alexander-brito.jpg"
                alt="Alexander Brito, fundador da Britech"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-[center_25%]"
              />
            </picture>
            <div>
              <p className="font-display text-xl font-semibold">Alexander Brito</p>
              <p className="text-muted-foreground">Fundador · Arquiteto de software</p>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={15} aria-hidden="true" />
              Blumenau, SC
            </p>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary no-underline"
            >
              <Linkedin size={16} aria-hidden="true" />
              Britech no LinkedIn
            </a>
          </div>

          <div className="max-w-2xl">
            <Eyebrow>Quem conduz</Eyebrow>
            <h2 id="quem-titulo" className="mb-8">
              Você fala direto com quem desenvolve
            </h2>
            <div className="space-y-5 text-lead text-muted-foreground">
              <p>
                Alexander Brito trabalha com engenharia de software desde 2018. Nesses anos passou por 8 empresas e
                construiu sistemas regulados pelo Banco Central, plataformas de pagamento e SaaS de saúde, ambientes
                em que um erro custa caro.
              </p>
              <p>
                Em 2023 fundou a Britech para levar esse cuidado a empresas que precisam de tecnologia sem
                complicação. É dele também o DAG (Desenvolvimento Autônomo Governado), o método em que agentes de IA
                executam o trabalho e as pessoas decidem nos pontos de controle, hoje em produção no CRM Renke.
              </p>
              <p>
                O modelo é enxuto de propósito: sem camadas de atendimento entre você e quem decide. Quem faz o
                diagnóstico é quem desenha e acompanha o projeto.
              </p>
            </div>
            <Link href={ROUTES.cases} className="mt-8 inline-flex items-center gap-2 font-medium text-primary no-underline">
              Ver projetos no ar
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section labelledBy="fatos-titulo" className="py-16 md:py-20">
        <h2 id="fatos-titulo" className="sr-only">
          A Britech em fatos
        </h2>
        <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(([n, label]) => (
            <div key={n} className="border-t border-border-strong pt-5">
              <dt className="mb-2 font-display text-4xl font-bold tracking-tight">{n}</dt>
              <dd className="text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="principios-titulo">
        <SectionHeader
          id="principios-titulo"
          eyebrow="Como pensamos"
          title="Tecnologia como decisão de negócio"
          lead="Cada escolha técnica mexe com prazo, custo e risco. Por isso trabalhamos com três princípios fixos."
        />
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-2 mt-4">{p.title}</h3>
              <p className="text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <ContactBlock formName="sobre-rodape" />
    </>
  );
}
