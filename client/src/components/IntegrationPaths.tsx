import { Reveal, Section, SectionHeader, StepNumber } from './Section';
import { INTEGRATION_PATHS } from '@/lib/content';

/** "Com ou sem API": tira a objeção do sistema antigo. */
export function IntegrationPaths({ labelId = 'api-titulo' }: { labelId?: string }) {
  return (
    <Section labelledBy={labelId}>
      <SectionHeader
        id={labelId}
        eyebrow="Com ou sem API"
        title="Funciona com o sistema que você tem, ou com um novo"
        lead="Sistema antigo não é desculpa para continuar no manual. Para cada caso, existe um caminho."
      />
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {INTEGRATION_PATHS.map((p, i) => (
          <Reveal as="li" key={p.tag} delay={i * 80} className="flex flex-col bg-background p-7 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <StepNumber n={i + 1} />
              <span className="font-mono text-xs text-primary">{p.tag}</span>
            </div>
            <h3 className="mb-3">{p.title}</h3>
            <p className="text-muted-foreground">{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
