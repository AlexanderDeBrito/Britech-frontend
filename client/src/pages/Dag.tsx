import { ArrowRight, Check, Eye, FileCheck2, ListOrdered, Repeat, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { DagFlow } from '@/components/DagFlow';
import { DagVideo } from '@/components/DagVideo';
import { MetricGrid } from '@/components/Metrics';
import { FaqSection } from '@/components/FaqSection';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { DAG_GATES, RENKE_FOOTNOTE, RENKE_MAIN, RENKE_OTHER } from '@/lib/dag';
import { FAQ } from '@/lib/faq';

const DIFFERENTIALS = [
  {
    icon: ListOrdered,
    title: 'O agente não escolhe a tarefa',
    text: 'A fila é determinística e vem do tracker do time. Prioridade é decisão humana.',
  },
  {
    icon: Eye,
    title: 'Quem implementa não verifica',
    text: 'Quatro revisões independentes, uma delas por um modelo de outro fornecedor, para não repetir os mesmos pontos cegos.',
  },
  {
    icon: FileCheck2,
    title: 'Prova de entrega, não só teste verde',
    text: 'Critério de aceite executável e cobertura do escopo item a item antes do merge.',
  },
  {
    icon: ShieldCheck,
    title: 'Guardas em código, não em prompt',
    text: 'Bloqueios automáticos de comandos destrutivos, vazamento de credenciais e logins interativos.',
  },
  {
    icon: Repeat,
    title: 'Cada gate tem um incidente atrás',
    text: 'As regras nascem de falhas reais e são revistas a cada ciclo. O harness aprende com o uso.',
  },
  {
    icon: Users,
    title: 'Executores intercambiáveis',
    text: 'Funciona com diferentes ferramentas e fornecedores de IA, com troca automática quando um deles falha.',
  },
];

const PHASES = [
  {
    duration: '1 semana',
    title: 'Diagnóstico',
    text: 'Levantamento do repositório, do tracker, do pipeline e da arquitetura. Linha de base de métricas e escolha do fluxo piloto.',
    output: 'Relatório com gates propostos, riscos e plano de implantação.',
  },
  {
    duration: '2–3 semanas',
    title: 'Implantação',
    text: 'DAG instalado no seu ambiente: fila, especificação, revisões independentes, deploy e testes com revert. Time treinado nos gates humanos.',
    output: 'DAG rodando no fluxo piloto, com playbook de operação.',
  },
  {
    duration: '30 dias',
    title: 'Piloto medido',
    text: 'O time opera com o DAG no dia a dia enquanto acompanhamos os números e ajustamos os gates.',
    output: 'Relatório antes e depois e recomendação para escalar (ou não).',
  },
];

const PREREQUISITES = [
  'Repositório versionado (Git) e um fluxo de pull requests',
  'Tracker de tarefas em uso pelo time',
  'Build e testes que rodam de forma automatizada (ou disposição para criar)',
  'Um ambiente de desenvolvimento ou homologação separado da produção',
];

export default function Dag() {
  return (
    <>
      <PageHero
        eyebrow="Para times de tecnologia"
        title="DAG: Desenvolvimento Autônomo Governado"
        description="No uso comum de IA, o desenvolvedor conduz cada passo e a IA sugere. No DAG é o contrário: o agente faz a tarefa inteira, da especificação ao código revisado, publicado e testado, e as pessoas decidem nos pontos de controle (gates)."
        whatsappMessage={WHATSAPP_MESSAGES.times}
      />

      <Section labelledBy="oque-titulo" className="py-16 md:py-20">
        <h2 id="oque-titulo" className="sr-only">
          O que é o DAG
        </h2>
        <p className="max-w-4xl font-display text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
          Autonomia para os agentes, governança nos gates, decisão com as pessoas.
        </p>
        <p className="mt-6 max-w-3xl text-lead text-muted-foreground">
          Autonomia sem gate é dívida técnica em velocidade industrial. O que torna o DAG replicável não são os
          agentes: é o conjunto de gates que decide o que avança.
        </p>
      </Section>

      <DagVideo />

      <Section labelledBy="fluxo-titulo">
        <SectionHeader
          id="fluxo-titulo"
          eyebrow="Como funciona"
          title="Uma tarefa do início ao fim, sem ninguém conduzir cada passo"
          lead="Dois gates humanos nas pontas; entre eles, o agente executa e os gates automáticos decidem o que avança."
        />
        <DagFlow />
      </Section>

      <Section labelledBy="gates-titulo">
        <SectionHeader
          id="gates-titulo"
          eyebrow="Os gates"
          title="Seis gates automáticos entre o “pode ir” e o aceite"
          lead="Nenhum depende da boa vontade do agente: todos são verificações executáveis, com critério de aprovação explícito."
        />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {DAG_GATES.map((g, i) => (
            <li key={g.title} className="bg-background p-7">
              <span className="font-mono text-xs text-primary">Gate {String(i + 1).padStart(2, '0')}</span>
              <h3 className="mb-2 mt-3 text-lg">{g.title}</h3>
              <p className="text-muted-foreground">{g.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="dif-titulo">
        <SectionHeader
          id="dif-titulo"
          eyebrow="Diferente de só usar um assistente de código"
          title="O que o DAG faz que um agente sozinho não faz"
        />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIALS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 80} className="border-t border-border-strong pt-6">
              <Icon size={22} aria-hidden="true" className="mb-4 text-muted-foreground" />
              <h3 className="mb-2 text-lg">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="res-titulo">
        <SectionHeader
          id="res-titulo"
          eyebrow="Resultados"
          title="Em produção no CRM Renke"
          lead="Números do tracker do cliente, comparando uma janela antes e outra depois do DAG em escala."
        />
        <h3 className="mb-5 text-lg">Frente principal do CRM</h3>
        <MetricGrid metrics={RENKE_MAIN} />
        <h3 className="mb-5 mt-12 text-lg">Desenvolvedor de outra vertical, após ~10 dias de DAG</h3>
        <MetricGrid metrics={RENKE_OTHER} />
        <p className="mt-8 max-w-4xl text-sm text-muted-foreground">{RENKE_FOOTNOTE}</p>
        <Link href={ROUTES.caseRenke} className="mt-8 inline-flex items-center gap-2 font-medium text-primary no-underline">
          Ler o case completo
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      <Section labelledBy="impl-titulo">
        <SectionHeader
          id="impl-titulo"
          eyebrow="Implantação"
          title="Três etapas, cada uma com uma decisão sua no final"
          lead="Começa pelo diagnóstico grátis. O escopo e o investimento de cada etapa são definidos depois dele, de acordo com o tamanho do time e do fluxo."
        />
        <ol className="grid gap-6 md:grid-cols-3">
          {PHASES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="flex flex-col rounded-2xl border border-border bg-card p-7">
              <div className="mb-6 flex items-center justify-between">
                <StepNumber n={i + 1} />
                <span className="font-mono text-xs text-muted-foreground">{p.duration}</span>
              </div>
              <h3 className="mb-3">{p.title}</h3>
              <p className="flex-1 text-muted-foreground">{p.text}</p>
              <p className="mt-6 border-t border-border pt-4 text-sm">
                <strong className="font-semibold">Você recebe:</strong> {p.output}
              </p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-12 rounded-2xl border border-border p-7 md:p-8">
          <h3 className="mb-5 text-lg">Pré-requisitos</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {PREREQUISITES.map((t) => (
              <li key={t} className="flex gap-3 text-muted-foreground">
                <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Falta algum? O diagnóstico mostra o caminho mais curto para chegar lá.
          </p>
        </div>
      </Section>

      <FaqSection items={FAQ} title="Dúvidas sobre o DAG" />

      <ContactBlock
        formName="dag-rodape"
        title="Quer ver o DAG no seu time?"
        text="Conte como o seu time desenvolve hoje. No diagnóstico grátis mapeamos o fluxo e onde o DAG se aplica primeiro."
        whatsappMessage={WHATSAPP_MESSAGES.times}
      />
    </>
  );
}
