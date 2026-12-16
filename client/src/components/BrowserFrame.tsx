import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Moldura simples de navegador para prints de sistemas e sites. */
export function BrowserFrame({
  children,
  address,
  className,
}: {
  children: ReactNode;
  address?: string;
  className?: string;
}) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border-strong bg-background', className)}>
      <div className="flex h-8 items-center gap-3 border-b border-border px-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </span>
        {address && (
          <span className="truncate rounded-md bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
            {address}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
