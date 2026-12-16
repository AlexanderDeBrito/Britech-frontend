import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'wouter';
import { UserCheck, Bot, ArrowLeft, ArrowRight, MousePointerClick } from 'lucide-react';
import { DAG_FLOW } from '@/lib/dag';
import { ROUTES } from '@/lib/contact';
import { buttonClass } from './Button';

const TOTAL = DAG_FLOW.length;

/**
 * Fluxo do DAG como stepper interativo: 7 cards (abas) e um painel de detalhe.
 * O estado inicial é o passo 1, o mesmo que vai no HTML pré-renderizado.
 * Teclado: setas, Home e End movem entre os passos (padrão WAI-ARIA de abas).
 */
export function DagFlow({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabId = (i: number) => `${uid}-passo-${i + 1}`;
  const panelId = `${uid}-painel`;

  /** Ativa um passo e, na fileira rolável do mobile, traz o card para a vista sem mexer no scroll da página. */
  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(TOTAL - 1, i));
    setActive(next);
    const tab = tabRefs.current[next];
    const list = listRef.current;
    if (tab && list && list.scrollWidth > list.clientWidth) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      list.scrollTo({ left: tab.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (focus) tab?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: TOTAL - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key], true);
    }
  };

  const step = DAG_FLOW[active];
  const progress = ((active + 1) / TOTAL) * 100;

  return (
    <div>
      <p className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
        <MousePointerClick size={16} aria-hidden="true" className="text-primary" />
        Clique nos passos para ver como funciona
      </p>

      {/* Barra de progresso até o passo ativo */}
      <div aria-hidden="true" className="mb-4 h-px overflow-hidden bg-border-strong">
        <div
          className="h-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        ref={listRef}
        role="tablist"
        aria-label="Passos do DAG"
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pt-1 pb-2 -mt-1 -mb-2 lg:grid lg:grid-cols-7 lg:overflow-visible [scrollbar-width:thin]"
      >
        {DAG_FLOW.map((s, i) => {
          const Icon = s.human ? UserCheck : Bot;
          const isActive = i === active;
          const lit = i <= active;
          return (
            <button
              key={s.title}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group relative snap-start flex-shrink-0 w-[9.5rem] lg:w-auto text-left p-4 xl:p-5 rounded-2xl flex flex-col gap-3 cursor-pointer border transition-colors duration-200 motion-reduce:transition-none ${
                isActive
                  ? 'border-primary bg-primary-soft'
                  : lit
                    ? 'border-primary/40 bg-card hover:border-primary'
                    : 'border-border bg-card hover:border-border-strong'
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className={`font-mono text-xs ${lit ? 'text-primary' : 'text-muted-foreground'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon
                  size={18}
                  aria-hidden="true"
                  className={lit ? 'text-primary' : 'text-muted-foreground'}
                />
              </span>
              <span lang="pt-BR" className="text-base font-semibold leading-snug text-foreground hyphens-auto">
                {s.title}
              </span>
              <span
                className={`mt-auto font-mono text-[11px] ${lit ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {s.human ? 'Pessoa decide' : 'Agente executa'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Painel do passo ativo */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        aria-live="polite"
        className="mt-6 rounded-2xl border border-border bg-card p-6 md:p-8"
      >
        <div key={active} className="animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            {step.human ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary-soft px-3 py-1.5 text-sm font-medium text-primary">
                <UserCheck size={16} aria-hidden="true" />
                Você decide aqui
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border-strong px-3 py-1.5 text-sm font-medium text-foreground">
                <Bot size={16} aria-hidden="true" className="text-primary" />
                Este passo é executado pelo DAG
              </span>
            )}
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {`Passo ${active + 1} de ${TOTAL}`}
            </span>
          </div>
          <h3 className="mb-3">{step.title}</h3>
          <p className={`max-w-3xl text-muted-foreground ${compact ? '' : 'text-lg'}`}>
            {compact ? step.description : step.detail}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            className={buttonClass('secondary', 'sm')}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Anterior
          </button>
          {active < TOTAL - 1 ? (
            <button
              type="button"
              onClick={() => go(active + 1)}
              className={buttonClass('primary', 'sm')}
            >
              Próximo
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <Link
              href={ROUTES.diagnostico}
              className={buttonClass('primary', 'sm')}
            >
              Agendar diagnóstico grátis
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <p className="mt-6 text-muted-foreground">
        <strong className="font-semibold text-foreground">Os agentes executam. Você decide nos gates.</strong> Entre um
        gate humano e outro, cada passo só avança se os gates automáticos estiverem verdes.
      </p>
    </div>
  );
}
