import type { CSSProperties, ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { LeadForm } from './LeadForm';
import { DiagnosticoCta } from './DiagnosticoCta';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppLink';
import { buttonClass } from './Button';
import { CONTACT, WHATSAPP_MESSAGES } from '@/lib/contact';
import { cn } from '@/lib/utils';
import { LEAD_FORM_ID } from '@/lib/lead-anchor';

/** Etiqueta curta acima dos títulos, em fonte mono. Sempre em "Sentence case". */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('mb-4 font-mono text-[0.8125rem] leading-none text-primary', className)}>{children}</p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  className,
  align = 'left',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={cn('mb-12 max-w-2xl md:mb-14', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="mt-5 text-lead text-muted-foreground">{lead}</p>}
    </div>
  );
}

/** Bloco de seção com o espaçamento padrão. */
export function Section({
  children,
  className,
  id,
  labelledBy,
  bordered = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('py-20 md:py-28', bordered && 'border-t border-border', className)}
    >
      <div className="container">{children}</div>
    </section>
  );
}

/** Aparece ao rolar (só com JavaScript). delay em ms para escalonar. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'article';
}) {
  return (
    <Tag className={cn('reveal', className)} style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}

/** Número de etapa em mono: 01, 02… */
export function StepNumber({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cn('font-mono text-sm text-primary', className)} aria-hidden="true">
      {String(n).padStart(2, '0')}
    </span>
  );
}

/** Marcador visível de informação a confirmar pelo Alexander antes de publicar. */
export function Confirmar({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-primary-soft px-1.5 py-0.5 font-mono text-[0.8em] text-primary">[{children}]</mark>
  );
}

/**
 * Bloco de contato no fim de toda página.
 * - "form": formulário completo (páginas que não têm formulário no topo);
 * - "compact": só os botões (home, diagnóstico e contato, que já têm o formulário).
 */
export function ContactBlock({
  variant = 'form',
  formName,
  title = 'Vamos conversar sobre a sua empresa',
  text = 'Conte o que está travando hoje. No diagnóstico grátis a gente entende o seu processo e mostra o que dá para resolver com sistema, site ou automação, sem compromisso.',
  whatsappMessage = WHATSAPP_MESSAGES.diagnostico,
}: {
  variant?: 'form' | 'compact';
  formName?: string;
  title?: ReactNode;
  text?: ReactNode;
  whatsappMessage?: string;
}) {
  const channels = (
    <div className="flex flex-wrap gap-3">
      <WhatsAppLink message={whatsappMessage} className={buttonClass('secondary', 'lg')}>
        <WhatsAppIcon size={18} className="text-whatsapp" />
        Chamar no WhatsApp
      </WhatsAppLink>
      <a href={`mailto:${CONTACT.email}`} className={buttonClass('ghost', 'lg')}>
        <Mail size={18} aria-hidden="true" />
        {CONTACT.email}
      </a>
    </div>
  );

  if (variant === 'compact') {
    return (
      <Section labelledBy="contato-final">
        <div className="flex flex-col gap-8 rounded-2xl border border-border bg-card p-8 md:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 id="contato-final" className="mb-4">
              {title}
            </h2>
            <p className="text-muted-foreground">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <DiagnosticoCta className={buttonClass('primary', 'lg')} />
            <WhatsAppLink message={whatsappMessage} className={buttonClass('secondary', 'lg')}>
              <WhatsAppIcon size={18} className="text-whatsapp" />
              WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section labelledBy="contato-final">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>Diagnóstico grátis</Eyebrow>
          <h2 id="contato-final" className="mb-5">
            {title}
          </h2>
          <p className="mb-8 max-w-lg text-lead text-muted-foreground">{text}</p>
          {channels}
        </div>
        <div id={LEAD_FORM_ID} className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <LeadForm formName={formName ?? 'rodape'} />
        </div>
      </div>
    </Section>
  );
}
