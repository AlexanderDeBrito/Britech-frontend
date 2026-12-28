import { Check } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { AgendarAlternativa } from '@/components/AgendarCta';
import { LeadForm } from '@/components/LeadForm';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { ROUTES } from '@/lib/contact';
import { STEPS } from '@/lib/content';
import { LEAD_FORM_ID } from '@/lib/lead-anchor';

const IN_THE_CALL = [
  'Como a sua empresa funciona hoje: vendas, atendimento, controles e ferramentas.',
  'Onde está o gargalo: o que toma mais tempo, onde se perde pedido ou dinheiro.',
  'O que resolver primeiro, com sistema, site ou automação, e o que pode esperar.',
  'Os próximos passos, mesmo que a resposta seja "ainda não".',
];

export default function Diagnostico() {
  return (
    <>
      <PageHero
        eyebrow="Diagnóstico grátis"
        title="Comece pelo diagnóstico grátis"
        description={
          <>
            <p>
              Uma conversa por vídeo com quem vai desenvolver. Você explica como a empresa funciona e onde está o
              aperto, e sai sabendo o que dá para resolver e por onde começar.
            </p>
            <p>Grátis e sem compromisso. Preencha o formulário e a gente te chama no WhatsApp em até 1 dia útil.</p>
          </>
        }
        actions="none"
        aside={
          <div id={LEAD_FORM_ID} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="mb-1.5 text-h3">Agende seu diagnóstico grátis</h2>
            <p className="mb-6 text-sm text-muted-foreground">Leva menos de 1 minuto.</p>
            <LeadForm formName="diagnostico-topo" usePresets />
            <AgendarAlternativa />
          </div>
        }
      />

      <Section labelledBy="conversa-titulo">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeader
            id="conversa-titulo"
            eyebrow="Na conversa"
            title="O que a gente vê juntos"
            className="mb-0"
          />
          <ul className="border-t border-border">
            {IN_THE_CALL.map((t) => (
              <li key={t} className="flex gap-4 border-b border-border py-5 text-lg">
                <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="depois-titulo">
        <SectionHeader
          id="depois-titulo"
          eyebrow="Depois do diagnóstico"
          title="Se fizer sentido seguir"
          lead="Você recebe uma proposta por escrito e decide com calma. Nada começa sem o seu ok."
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
        <p className="mt-12 max-w-2xl text-muted-foreground">
          Tem um time de tecnologia e quer conhecer o DAG? O diagnóstico também é o primeiro passo.{' '}
          <Link href={ROUTES.dag} className="link">
            Veja como funciona a implantação do DAG
          </Link>
          .
        </p>
      </Section>

      <ContactBlock
        variant="compact"
        title="Prefere conversar antes?"
        text="Chame no WhatsApp e tire as suas dúvidas sobre o diagnóstico."
      />
    </>
  );
}
