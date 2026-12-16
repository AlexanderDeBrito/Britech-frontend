import type { Metric } from '@/lib/dag';
import { cn } from '@/lib/utils';

export function MetricCard({ metric, highlight = false }: { metric: Metric; highlight?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-4 rounded-2xl border bg-card p-6', highlight ? 'border-primary/30' : 'border-border')}>
      <p className="text-sm text-muted-foreground">{metric.label}</p>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-lg text-muted-foreground line-through decoration-muted-foreground/50">
          {metric.before}
        </span>
        <span aria-hidden="true" className="text-muted-foreground">
          →
        </span>
        <span className="sr-only">para</span>
        <span className={cn('font-display text-4xl font-bold tracking-tight md:text-5xl', highlight && 'text-primary')}>
          {metric.after}
        </span>
      </div>
      {metric.note && <span className="font-mono text-xs text-primary">{metric.note}</span>}
    </div>
  );
}

export function MetricGrid({ metrics, highlightFirst = true }: { metrics: Metric[]; highlightFirst?: boolean }) {
  return (
    <div className={cn('grid grid-cols-1 gap-4', metrics.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
      {metrics.map((m, i) => (
        <MetricCard key={m.label} metric={m} highlight={highlightFirst && i < Math.min(2, metrics.length - 1)} />
      ))}
    </div>
  );
}
