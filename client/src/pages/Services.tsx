import { ArrowRight, ArrowUpRight, Bot, Check, Code2, Globe } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { RENKE_MAIN } from '@/lib/dag';
import { ROUTES } from '@/lib/contact';
import { METHOD_NAME, STEPS } from '@/lib/content';
import { IntegrationPaths } from '@/components/IntegrationPaths';

const SIGNS = [
  'Pedido e orçamento se perdem no meio das conversas do WhatsApp.',
  'Os controles estão em planilhas que só uma pessoa entende.',
  'O time responde as mesmas perguntas dezenas de vezes por dia.',
  'O site existe, mas não traz cliente nem mostra de onde eles vêm.',
];

const SERVICES = [
  {
    id: 'sistemas',
    icon: Code2,
    title: 'Sistemas sob medida',
    text: 'Um sistema feito do jeito que a sua empresa trabalha, no lugar das planilhas e dos controles espalhados. Acessa pelo navegador, no computador ou no celular.',
    items: [
      'Pedidos, orçamentos e vendas',
      'Agenda, atendimento e ordens de serviço',
      'Estoque, compras e financeiro',
      'Painel com os números do dia',
      'Integração com WhatsApp, pagamentos e os sistemas que você já usa',
    ],
    forWho: 'Para a empresa que cresceu e as planilhas não dão mais conta.',
  },
  {
    id: 'sites',
    icon: Globe,
    title: 'Sites que trazem cliente',
    text: 'Site e páginas de campanha rápidos no celular, fáceis de achar no Google e feitos para virar conversa, com a medição de onde veio cada contato.',
    items: [
      'Site da empresa e páginas de campanha',
      'Carregamento rápido e boa posição no Google',
      'Formulário e WhatsApp com a origem de cada contato',
      'Pixels da Meta e do Google configurados, com aviso de cookies (LGPD)',
    ],
    forWho: 'Para quem investe em anúncio e quer saber o que dá retorno.',
  },
  {
    id: 'automacoes',
    icon: Bot,
    title: 'Automações com IA',
    text: 'IA que segue regra, não inventa e chama o time quando precisa. Ela cuida do repetitivo e passa para uma pessoa o que exige decisão.',
    items: [
      'Atendimento no WhatsApp com as regras da sua empresa',
      'Triagem de contatos e pedidos',
      'Resumo da conversa e encaminhamento para a pessoa certa',
      'Tarefas repetitivas: lançar dados, gerar documentos, avisar clientes',
    ],
    forWho: 'Para o time que gasta o dia em tarefa repetida em vez de vender e atender.',
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Serviços"
        title="Software sob medida para a sua empresa crescer sem bagunça"
        description="Sistemas, sites e automações com IA para pequenas e médias empresas. A gente entende como a sua empresa funciona e constrói o que falta, em etapas que você acompanha."
      />

      <Section labelledBy="sinais-titulo">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeader
            id="sinais-titulo"
            eyebrow="Quando faz sentido"
            title="Sinais de que está na hora"
            lead="Se você se reconhece em algum deles, o diagnóstico grátis mostra o que dá para resolver primeiro."
            className="mb-0"
          />
          <ul className="border-t border-border">
            {SIGNS.map((s) => (
              <li key={s} className="flex gap-4 border-b border-border py-5 text-lg">
                <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="servicos-titulo">
        <SectionHeader id="servicos-titulo" eyebrow="O que fazemos" title="Três frentes, um mesmo cuidado" />
        <div className="flex flex-col gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} as="article">
                <div id={s.id} className="grid gap-8 rounded-2xl border border-border bg-card p-7 md:grid-cols-[1fr_1fr] md:gap-12 md:p-10">
                  <div>
                    <div className="mb-8 flex items-center gap-4">
                      <StepNumber n={i + 1} />
                      <Icon size={22} aria-hidden="true" className="text-muted-foreground" />
                    </div>
                    <h3 className="mb-4 text-h2">{s.title}</h3>
                    <p className="mb-6 text-muted-foreground">{s.text}</p>
                    <p className="font-mono text-sm text-foreground/80">{s.forWho}</p>
                  </div>
                  <ul className="flex flex-col gap-3 self-center">
                    {s.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section labelledBy="como-titulo">
        <SectionHeader
          id="como-titulo"
          eyebrow={`Como trabalhamos · ${METHOD_NAME}`}
          title="Implantação e operação acompanhada, sem surpresa"
          lead="Você paga a implantação do que for construído e uma mensalidade de operação acompanhada: a gente monitora o que está rodando e evolui com você todo mês. Os valores vêm na proposta, depois do diagnóstico."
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

      <Section labelledBy="publicos-titulo">
        <SectionHeader
          id="publicos-titulo"
          eyebrow="Também atendemos"
          title="Times de tecnologia e escritórios de contabilidade"
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href={ROUTES.dag}
            className="group flex flex-col rounded-2xl border border-border bg-card p-7 text-foreground no-underline transition-colors hover:border-border-strong md:p-8"
          >
            <p className="mb-4 font-mono text-xs text-muted-foreground">Para times de tecnologia</p>
            <h3 className="mb-3">Implantação do DAG</h3>
            <p className="mb-6 text-muted-foreground">
              O DAG (Desenvolvimento Autônomo Governado) coloca agentes de IA para executar a tarefa inteira, com
              revisões independentes e testes, enquanto o seu time decide nos pontos de controle. Também cuidamos de
              arquitetura de SaaS, integrações e nuvem.
            </p>
            <p className="mb-8 font-mono text-sm">
              CRM Renke: {RENKE_MAIN[0].before} → {RENKE_MAIN[0].after} estimadas entregues por mês
            </p>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
              Conhecer o DAG
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
          <Link
            href={ROUTES.produtoLancamentos}
            className="group flex flex-col rounded-2xl border border-border bg-card p-7 text-foreground no-underline transition-colors hover:border-border-strong md:p-8"
          >
            <p className="mb-4 font-mono text-xs text-muted-foreground">Para escritórios de contabilidade</p>
            <h3 className="mb-3">Razão: lançamentos de extrato</h3>
            <p className="mb-8 text-muted-foreground">
              Suba o extrato em PDF, foto ou OFX e receba os lançamentos no plano de contas de cada cliente, com a
              confiança de cada um. Em validação com os primeiros escritórios.
            </p>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
              Conhecer o Razão
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </div>
        <Link href={ROUTES.cases} className="mt-10 inline-flex items-center gap-2 font-medium text-primary no-underline">
          Ver projetos no ar
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      <ContactBlock formName="servicos-rodape" />
    </>
  );
}
