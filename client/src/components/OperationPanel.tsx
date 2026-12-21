import { Bot, FileCheck2, Activity, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Números reais da operação para o painel do hero.
 *
 * AGUARDA APROVAÇÃO DO ALEXANDER: só entra número com fonte verificável
 * (por exemplo, o total de conversas do Allegro IA no mês, tirado do painel
 * dele). Enquanto for `null`, o painel mostra só o tipo de evento, sem número,
 * marcado como exemplo ilustrativo.
 */
export const PAINEL_METRICAS: { label: string; value: string; source: string }[] | null = null;

/** Eventos ilustrativos: o que a operação faz, sem quantidade nem horário. */
const EVENTOS: { icon: LucideIcon; who: string; what: string }[] = [
  { icon: Bot, who: 'Allegro IA', what: 'respondeu um pedido de orçamento no WhatsApp' },
  { icon: UserRound, who: 'Allegro IA', what: 'passou um lead qualificado ao comercial, com resumo' },
  { icon: FileCheck2, who: 'Lume', what: 'página de campanha aprovada pelo cliente da agência' },
  { icon: Activity, who: 'Automação', what: 'pedidos lançados no sistema, execução monitorada' },
];

export function OperationPanel({ className = '' }: { className?: string }) {
  const metrics = PAINEL_METRICAS;
  return (
    <figure className={`rounded-2xl border border-border bg-card/80 p-5 backdrop-blur-sm ${className}`}>
      <figcaption className="mb-4 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-medium">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          Operação Britech
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {metrics ? 'Dados da operação' : 'Exemplo ilustrativo'}
        </span>
      </figcaption>

      {metrics ? (
        <dl className="grid grid-cols-3 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-border p-3">
              <dt className="text-xs text-muted-foreground">{m.label}</dt>
              <dd className="mt-1 font-mono text-xl text-primary">{m.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {EVENTOS.map(({ icon: Icon, who, what }) => (
            <li key={what} className="flex items-start gap-3 rounded-xl border border-border bg-background/60 px-3 py-2.5 text-sm">
              <Icon size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              <span>
                <span className="font-medium">{who}</span>{' '}
                <span className="text-muted-foreground">{what}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
