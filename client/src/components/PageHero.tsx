import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { DiagnosticoCta } from './DiagnosticoCta';
import { buttonClass } from './Button';
import { Eyebrow } from './Section';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppLink';
import { WHATSAPP_MESSAGES } from '@/lib/contact';
import { cn } from '@/lib/utils';

/**
 * Topo das páginas internas: etiqueta, título, texto e ações. Editorial, sem
 * efeitos. `aside` ocupa a coluna da direita (ex.: formulário).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  actions = 'default',
  whatsappMessage = WHATSAPP_MESSAGES.diagnostico,
  aside,
  children,
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** "default" = Diagnóstico grátis + WhatsApp; "none" = sem botões; ou botões próprios. */
  actions?: 'default' | 'none' | ReactNode;
  whatsappMessage?: string;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const buttons =
    actions === 'default' ? (
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <DiagnosticoCta className={buttonClass('primary', 'lg')}>
          Agendar diagnóstico grátis
          <ArrowRight size={18} aria-hidden="true" />
        </DiagnosticoCta>
        <WhatsAppLink message={whatsappMessage} className={buttonClass('secondary', 'lg')}>
          <WhatsAppIcon size={18} className="text-whatsapp" />
          Chamar no WhatsApp
        </WhatsAppLink>
      </div>
    ) : actions === 'none' ? null : (
      actions
    );

  return (
    <section aria-labelledby="pagina-titulo" className={cn('pb-16 pt-12 md:pb-24 md:pt-20', className)}>
      <div className={cn('container', aside && 'grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16')}>
        <div className="max-w-3xl">
          <Eyebrow className="animate-enter">{eyebrow}</Eyebrow>
          <h1 id="pagina-titulo" className="animate-rise">
            {title}
          </h1>
          {description && (
            <div className="animate-enter mt-6 max-w-2xl text-lead text-muted-foreground [animation-delay:120ms] [&>p+p]:mt-4">
              {typeof description === 'string' ? <p>{description}</p> : description}
            </div>
          )}
          {buttons && <div className="animate-enter mt-9 [animation-delay:200ms]">{buttons}</div>}
          {children}
        </div>
        {aside && <div className="animate-enter [animation-delay:150ms]">{aside}</div>}
      </div>
    </section>
  );
}
