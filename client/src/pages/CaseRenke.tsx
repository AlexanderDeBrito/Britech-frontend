import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { MetricGrid } from '@/components/Metrics';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { RENKE_FOOTNOTE, RENKE_MAIN, RENKE_MONTHLY_HOURS, RENKE_OTHER } from '@/lib/dag';

const fmt = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });

function HoursChart() {
  const max = Math.max(...RENKE_MONTHLY_HOURS.map((m) => m.dag + m.manual));
  return (
    <figure className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <figcaption className="mb-8">
        <h3 className="text-lg">Horas estimadas entregues por mês</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Frente principal do CRM, 2026. DAG em escala a partir de julho. Fevereiro e março sem dados.
        </p>
      </figcaption>
      <div className="flex h-64 items-end gap-2 sm:gap-4" role="list">
        {RENKE_MONTHLY_HOURS.map((m) => {
          const total = m.dag + m.manual;
          return (
            <div
              key={m.month}
              role="listitem"
              aria-label={`${m.month}: ${fmt(total)} horas estimadas, ${fmt(m.dag)} via DAG`}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="font-mono text-xs text-muted-foreground">{fmt(total)}h</span>
              <div className="flex w-full max-w-[56px] flex-col justify-end" style={{ height: `${(total / max) * 85}%` }}>
                <div className="w-full rounded-t-[4px] bg-primary" style={{ height: `${(m.dag / total) * 100}%` }} />
                <div
                  className={`w-full bg-chart-4 ${m.dag === 0 ? 'rounded-t-[4px]' : ''}`}
                  style={{ height: `${(m.manual / total) * 100}%` }}
                />
              </div>
              <span className="font-mono text-xs text-muted-foreground">{m.month}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-primary" /> via DAG
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-chart-4" /> manual
        </span>
      </div>
    </figure>
  );
}

const CONTEXT = [
  {
    title: 'Contexto',
    text: 'A Renke Studio, cliente da Britech, opera um CRM SaaS B2B em produção, com clientes usando o sistema todos os dias e um time dividido em verticais de produto.',
  },
  {
    title: 'Desafio',
    text: 'Aumentar o volume de entrega sem transformar a revisão em gargalo nem deixar a arquitetura se desfazer com código gerado por IA sem controle.',
  },
  {
    title: 'O que foi implantado',
    text: 'O DAG, conduzido por Alexander Brito: tarefas priorizadas no tracker, especificação, código, 4 revisões independentes, deploy e testes ponta a ponta com revert automático. As pessoas ficaram nos gates de entrada e de homologação.',
  },
];

const LESSONS = [
  ['Volume e tamanho', 'O ganho aparece no volume e no tamanho do que é entregue, não só em tarefas pequenas feitas mais rápido.'],
  ['Gates primeiro', 'Cada gate foi adicionado depois de uma falha real. Sem eles, mais volume significaria mais retrabalho.'],
  ['Pessoas no controle', 'Priorizar e homologar continuaram sendo decisões humanas. O que mudou foi todo o trabalho entre uma coisa e outra.'],
];

export default function CaseRenke() {
  return (
    <>
      <PageHero
        eyebrow="Case · CRM Renke"
        title="CRM Renke: 12× mais horas entregues com o DAG"
        description="Em poucos meses de DAG em escala, a frente principal do CRM passou de 16h para 194h estimadas entregues por mês, e o ciclo mediano caiu de 22 para 12 dias, com as pessoas decidindo nos gates."
        whatsappMessage={WHATSAPP_MESSAGES.times}
      >
        <Link
          href={ROUTES.cases}
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground no-underline hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Todo o portfólio
        </Link>
      </PageHero>

      <Section labelledBy="contexto-titulo">
        <h2 id="contexto-titulo" className="sr-only">
          Contexto do case
        </h2>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {CONTEXT.map(({ title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-3 mt-4">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="numeros-titulo">
        <SectionHeader
          id="numeros-titulo"
          eyebrow="Antes e depois"
          title="Os números"
          lead="Medidos no tracker do próprio cliente, comparando janelas antes e depois do DAG."
        />
        <h3 className="mb-5 text-lg">Frente principal do CRM (conduzida por Alexander Brito)</h3>
        <MetricGrid metrics={RENKE_MAIN} />
        <p className="mt-4 text-sm text-muted-foreground">
          Em agosto e setembro, 81% das entregas dessa frente passaram pelo DAG (antes: 0%).
        </p>

        <div className="mt-12">
          <HoursChart />
        </div>

        <h3 className="mb-5 mt-14 text-lg">Desenvolvedor de outra vertical, após ~10 dias de DAG</h3>
        <MetricGrid metrics={RENKE_OTHER} />
        <p className="mt-4 text-sm text-muted-foreground">
          Com pouco tempo de uso, o ciclo mediano caiu pela metade. É um sinal forte, mas ainda cedo: a janela depois
          tem só um mês.
        </p>

        <div className="mt-12 rounded-2xl border border-border p-6">
          <h3 className="mb-2 text-base">Como ler estes números</h3>
          <p className="text-sm text-muted-foreground">{RENKE_FOOTNOTE}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Horas rastreadas ficaram de fora porque são registradas de forma irregular; horas estimadas são a soma das
            estimativas das tarefas entregues no mês.
          </p>
        </div>
      </Section>

      <Section labelledBy="licoes-titulo">
        <SectionHeader id="licoes-titulo" eyebrow="O que aprendemos" title="O ganho veio do processo, não do modelo" />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {LESSONS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="border-t border-border-strong pt-6">
              <h3 className="mb-3">{t}</h3>
              <p className="text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBlock
        formName="case-renke-rodape"
        title="Quer números assim no seu time?"
        text="No diagnóstico grátis olhamos o fluxo atual do seu time e desenhamos um piloto medido com os dados do seu próprio tracker."
        whatsappMessage={WHATSAPP_MESSAGES.times}
      />
    </>
  );
}
