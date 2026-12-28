import { ArrowRight, ArrowUpRight, Bot, Check, Code2, Globe, UserRound } from 'lucide-react';
import { Link } from 'wouter';
import { BeamCard } from '@/components/BeamCard';
import { AgendarAlternativa } from '@/components/AgendarCta';
import { LeadForm } from '@/components/LeadForm';
import { HeroBackdrop } from '@/components/HeroBackdrop';
import { CaseCard } from '@/components/CaseCard';
import { FaqSection } from '@/components/FaqSection';
import { ContactBlock, Eyebrow, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { CASES } from '@/lib/cases';
import { ESCUDO_URL, ROUTES } from '@/lib/contact';
import { LEAD_FORM_ID } from '@/lib/lead-anchor';
import { HEADLINES, HEADLINE_ATIVA, METHOD_NAME, STEPS } from '@/lib/content';
import { OperationPanel } from '@/components/OperationPanel';
import { Segments } from '@/components/Segments';
import { RoiCalculator } from '@/components/RoiCalculator';
import { IntegrationPaths } from '@/components/IntegrationPaths';
import { Testimonials } from '@/components/Testimonials';

const OFFER = [
  {
    icon: Code2,
    title: 'Sistemas sob medida',
    text: 'Pedidos, estoque, agenda, atendimento, financeiro: um sistema feito do jeito que a sua empresa trabalha, no lugar das planilhas e dos controles espalhados.',
  },
  {
    icon: Globe,
    title: 'Sites que trazem cliente',
    text: 'Site rápido, fácil de achar no Google e pensado para virar conversa no WhatsApp, com a medição de onde veio cada contato.',
  },
  {
    icon: Bot,
    title: 'Automações com IA',
    text: 'Atendimento, triagem e tarefas repetitivas feitos por uma IA que segue as regras da sua empresa e chama uma pessoa quando precisa.',
  },
];

const AI_RULES = [
  {
    title: 'Segue regra',
    text: 'Responde só com o que a sua empresa definiu: preços, prazos, regiões, políticas.',
  },
  {
    title: 'Não inventa',
    text: 'Quando a resposta não está nas regras, ela diz que vai confirmar, em vez de chutar.',
  },
  {
    title: 'Chama o time quando precisa',
    text: 'Desconto, exceção ou reclamação vão para uma pessoa, com o resumo da conversa pronto.',
  },
];

function ChatExample() {
  const bubble = 'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed';
  return (
    <figure className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
        <span className="flex items-center gap-2 text-sm font-medium">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Bot size={16} aria-hidden="true" />
          </span>
          Atendimento da loja
        </span>
        <span className="font-mono text-xs text-muted-foreground">Exemplo ilustrativo</span>
      </figcaption>
      <div className="flex flex-col gap-3">
        <p className={`${bubble} self-end rounded-br-md bg-muted`}>Vocês entregam em Gaspar amanhã?</p>
        <p className={`${bubble} rounded-bl-md border border-border`}>
          Entregamos em Gaspar às terças e quintas. Amanhã é quarta, então a próxima entrega é na quinta. Quer
          que eu reserve?
        </p>
        <p className={`${bubble} self-end rounded-br-md bg-muted`}>Consegue 20% de desconto?</p>
        <p className={`${bubble} rounded-bl-md border border-border`}>
          Desconto eu não posso aprovar. Vou passar para a Ana, do comercial, com o resumo do seu pedido.
        </p>
        <p className="mt-1 flex items-center gap-2 self-center rounded-full border border-primary/30 bg-primary-soft px-3 py-1 font-mono text-xs text-primary">
          <UserRound size={13} aria-hidden="true" />
          Conversa passada para o time
        </p>
      </div>
    </figure>
  );
}

const HEADLINE = HEADLINES[HEADLINE_ATIVA];

const OWN_PRODUCTS = [
  {
    tag: 'Atendimento no WhatsApp',
    title: 'Allegro IA',
    text: 'Atende e faz a triagem no WhatsApp com persona humanizada, segue as regras da empresa e chama o time com o resumo. É ele que atende o WhatsApp da Britech.',
    href: ROUTES.produtoAllegro,
    cta: 'Conhecer o Allegro IA',
    external: false,
  },
  {
    tag: 'Para agências',
    title: 'Lume',
    text: 'Monta sites e landing pages com IA a partir do material de cada cliente, confere tudo antes de publicar e não inventa conteúdo.',
    href: ROUTES.produtoLume,
    cta: 'Conhecer a Lume',
    external: false,
  },
  {
    tag: 'Governança e LGPD · acesso antecipado',
    title: 'Escudo IA',
    text: 'Política de uso de IA, alertas de dados sensíveis e controle, para a empresa usar IA sem vazar dados de clientes.',
    href: ESCUDO_URL,
    cta: 'Conhecer o Escudo IA',
    external: true,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero com o formulário ao lado */}
      <section aria-labelledby="hero-titulo" className="relative isolate overflow-hidden">
        <HeroBackdrop />
        <div className="container grid gap-12 pb-20 pt-12 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-x-16 lg:gap-y-10 lg:pb-28">
          <div className="lg:col-start-1 lg:row-start-1">
            <Eyebrow className="animate-enter">Software sob medida · Blumenau/SC</Eyebrow>
            <h1 id="hero-titulo" className="animate-rise max-w-[18ch]">
              {HEADLINE.title}
            </h1>
            <p className="animate-enter mt-6 max-w-xl text-lead text-muted-foreground [animation-delay:120ms]">
              {HEADLINE.subtitle}
            </p>
            <ul className="animate-enter mt-8 flex flex-col gap-3 text-sm [animation-delay:200ms] sm:flex-row sm:flex-wrap sm:gap-x-6">
              {['Diagnóstico grátis e sem compromisso', 'Você fala direto com quem desenvolve', 'Atendemos todo o Brasil'].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2 text-muted-foreground">
                    <Check size={16} aria-hidden="true" className="text-primary" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div id={LEAD_FORM_ID} className="animate-enter [animation-delay:150ms] lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <BeamCard>
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="mb-1.5 text-h3">Agende seu diagnóstico grátis</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Conte o principal desafio. A resposta chega no seu WhatsApp em até 1 dia útil.
              </p>
                <LeadForm formName="home-topo" />
                <AgendarAlternativa />
              </div>
            </BeamCard>
          </div>

          <OperationPanel className="animate-enter [animation-delay:250ms] lg:col-start-1 lg:row-start-2 lg:max-w-xl" />
        </div>
      </section>

      <Segments />

      {/* O que fazemos */}
      <Section labelledBy="oferta-titulo">
        <SectionHeader
          id="oferta-titulo"
          eyebrow="O que fazemos"
          title="Tecnologia para a rotina da sua empresa funcionar melhor"
          lead="Começamos pelo problema, não pela ferramenta. Às vezes é um sistema, às vezes um site, às vezes uma automação. Muitas vezes, os três juntos."
        />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {OFFER.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 80} className="flex flex-col bg-background p-7 md:p-8">
              <div className="mb-10 flex items-center justify-between">
                <StepNumber n={i + 1} />
                <Icon size={22} aria-hidden="true" className="text-muted-foreground" />
              </div>
              <h3 className="mb-3">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
        <Link href={ROUTES.servicos} className="mt-8 inline-flex items-center gap-2 font-medium text-primary no-underline">
          Ver os serviços em detalhe
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      <RoiCalculator />

      {/* IA com regra */}
      <Section labelledBy="ia-titulo">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeader
              id="ia-titulo"
              eyebrow="IA com regra"
              title="IA que segue regra, não inventa e chama o time quando precisa"
              lead="A IA atende rápido a qualquer hora, mas só dentro do que a sua empresa decidiu. O resto continua com as pessoas."
              className="mb-10"
            />
            <ul className="flex flex-col gap-6">
              {AI_RULES.map((r, i) => (
                <li key={r.title} className="flex gap-4">
                  <StepNumber n={i + 1} className="pt-1" />
                  <div>
                    <h3 className="mb-1 text-lg">{r.title}</h3>
                    <p className="text-muted-foreground">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <ChatExample />
          </Reveal>
        </div>
      </Section>

      {/* Como funciona */}
      <Section labelledBy="como-titulo">
        <SectionHeader
          id="como-titulo"
          eyebrow={`Como funciona · ${METHOD_NAME}`}
          title="Do primeiro papo à operação acompanhada"
          lead="Você sabe o que vai receber, quanto vai custar e quando, antes de assinar qualquer coisa. Depois de no ar, a mensalidade é a operação acompanhada: a gente monitora e evolui com você, todo mês."
        />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-2 mt-4 text-lg">{s.title}</h3>
              <p className="text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <IntegrationPaths />

      {/* Produtos próprios */}
      <Section labelledBy="produtos-titulo">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="produtos-titulo"
            eyebrow="Produtos próprios"
            title="Produtos próprios, cada um para uma tarefa"
            lead="Além do sob medida, a Britech tem produtos próprios para tarefas que se repetem em muitas empresas."
          />
          <Link href={ROUTES.produtos} className="mb-12 inline-flex shrink-0 items-center gap-2 font-medium text-primary no-underline md:mb-14">
            Ver todos os produtos
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {OWN_PRODUCTS.map((p, i) => {
            const inner = (
              <>
                <p className="mb-4 font-mono text-xs text-muted-foreground">{p.tag}</p>
                <h3 className="mb-3">{p.title}</h3>
                <p className="mb-8 text-muted-foreground">{p.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
                  {p.cta}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </>
            );
            const cls =
              'group flex h-full flex-col rounded-2xl border border-border bg-card p-7 text-foreground no-underline transition-colors hover:border-border-strong md:p-8';
            return (
              <Reveal key={p.title} delay={i * 80}>
                {p.external ? (
                  <a href={p.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link href={p.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Portfólio */}
      <Section labelledBy="portfolio-titulo">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="portfolio-titulo"
            eyebrow="Portfólio"
            title="Projetos no ar"
            lead="Sistemas e sites que construímos e que estão funcionando hoje."
          />
          <Link href={ROUTES.cases} className="mb-12 inline-flex shrink-0 items-center gap-2 font-medium text-primary no-underline md:mb-14">
            Ver o portfólio
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <CaseCard item={c} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Também atendemos */}
      <Section labelledBy="tambem-titulo">
        <SectionHeader
          id="tambem-titulo"
          eyebrow="Também atendemos"
          title="Times de tecnologia e escritórios de contabilidade"
          lead="Além das empresas que precisam de software, temos duas frentes para públicos específicos."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              tag: 'Para times de tecnologia',
              title: 'DAG: desenvolvimento com agentes de IA e governança',
              text: 'Agentes de IA executam a tarefa inteira e o seu time decide nos pontos de controle. No CRM Renke, as horas estimadas entregues por mês foram de 16h para 194h.',
              href: ROUTES.dag,
              cta: 'Conhecer o DAG',
            },
            {
              tag: 'Para escritórios de contabilidade',
              title: 'Razão: lançamentos de extrato no plano de contas',
              text: 'Suba o extrato e receba os lançamentos no plano de contas de cada cliente, com a confiança de cada um. Em validação com os primeiros escritórios.',
              href: ROUTES.produtoLancamentos,
              cta: 'Conhecer o Razão',
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <Link
                href={f.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 text-foreground no-underline transition-colors hover:border-border-strong md:p-8"
              >
                <p className="mb-4 font-mono text-xs text-muted-foreground">{f.tag}</p>
                <h3 className="mb-3">{f.title}</h3>
                <p className="mb-8 text-muted-foreground">{f.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
                  {f.cta}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Quem conduz */}
      <Section labelledBy="quem-titulo">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <picture className="block size-36 overflow-hidden rounded-2xl border border-border md:size-44">
            <source type="image/webp" srcSet="/images/alexander-brito-2026.webp 1x, /images/alexander-brito-2026@2x.webp 2x" />
            <img
              src="/images/alexander-brito-2026.jpg"
              alt="Alexander Brito, fundador da Britech"
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </picture>
          <div className="max-w-2xl">
            <Eyebrow>Quem conduz</Eyebrow>
            <h2 id="quem-titulo" className="mb-5">
              Você fala direto com quem desenvolve
            </h2>
            <p className="mb-6 text-lead text-muted-foreground">
              Alexander Brito trabalha com engenharia de software desde 2018 e fundou a Britech em 2023, em
              Blumenau. Quem faz o diagnóstico é quem desenha e acompanha o projeto, sem intermediários.
            </p>
            <Link href={ROUTES.sobre} className="inline-flex items-center gap-2 font-medium text-primary no-underline">
              Conhecer a Britech
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Testimonials />

      <FaqSection />

      <ContactBlock
        variant="compact"
        title="Pronto para tirar a sua empresa da planilha?"
        text="O diagnóstico é grátis. Em até 1 dia útil a gente te chama no WhatsApp para marcar."
      />
    </>
  );
}
