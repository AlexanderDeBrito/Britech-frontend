import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import type { CaseItem } from '@/lib/cases';
import { BrowserFrame } from './BrowserFrame';
import { Confirmar } from './Section';

export function CaseCard({ item, headingLevel = 3 }: { item: CaseItem; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const host = item.link ? new URL(item.link).host : undefined;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-border-strong">
      <div className="border-b border-border bg-muted/40 p-4 pb-0 sm:p-5 sm:pb-0">
        <BrowserFrame address={host} className="rounded-b-none border-b-0">
          {item.image ? (
            <img
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center p-6 text-center">
              <Confirmar>{item.imagePending ?? 'IMAGEM'}</Confirmar>
            </div>
          )}
        </BrowserFrame>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="mb-3 font-mono text-xs text-muted-foreground">{item.category}</p>
        <Heading className="mb-3 text-h3">{item.title}</Heading>
        <p className="mb-5 text-muted-foreground">{item.description}</p>

        {item.delivered.length > 0 && (
          <ul className="mb-6 flex flex-wrap gap-2" aria-label="O que foi entregue">
            {item.delivered.map((d) => (
              <li key={d} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                {d}
              </li>
            ))}
          </ul>
        )}

        {item.confirmar && item.confirmar.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-1.5">
            {item.confirmar.map((c) => (
              <Confirmar key={c}>CONFIRMAR: {c}</Confirmar>
            ))}
          </div>
        )}

        <div className="mt-auto">
          {item.href ? (
            <Link href={item.href} className="inline-flex items-center gap-2 text-sm font-medium text-primary no-underline">
              Ver o case completo
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary no-underline"
            >
              Ver no ar
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
