import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { HOME_FAQ, type FaqItem } from '@/lib/faq';
import { Section, SectionHeader } from './Section';

/**
 * <details>/<summary> em vez de um accordion controlado por estado: o texto
 * das respostas fica sempre no HTML, que é o que o Google precisa ler para
 * validar o FAQPage do JSON-LD.
 */
export function FaqSection({
  items = HOME_FAQ,
  title = 'Perguntas frequentes',
  lead = 'Se a sua dúvida não estiver aqui, pergunte pelo WhatsApp.',
}: {
  items?: FaqItem[];
  title?: ReactNode;
  lead?: ReactNode;
} = {}) {
  return (
    <Section id="faq" labelledBy="faq-titulo">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader eyebrow="Dúvidas" title={title} lead={lead} id="faq-titulo" className="mb-0" />
        <div className="border-t border-border">
          {items.map((item) => (
            <details key={item.question} name="faq" className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 marker:content-['']">
                <h3 className="text-base font-semibold md:text-lg">{item.question}</h3>
                <Plus
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="-mt-1 max-w-2xl pb-6 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
