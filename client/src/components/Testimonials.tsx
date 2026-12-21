import { Section, SectionHeader } from './Section';
import { TESTIMONIALS } from '@/lib/testimonials';

/**
 * Depoimentos reais. Com a lista vazia, a seção não aparece no site.
 * Só entra depoimento de cliente real, com autorização expressa por escrito.
 */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <Section labelledBy="depoimentos-titulo">
      <SectionHeader id="depoimentos-titulo" eyebrow="Quem já trabalha com a gente" title="O que os clientes dizem" />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <li key={`${t.name}-${t.company}`}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-7">
              <blockquote className="mb-6 flex-1 text-lg">“{t.quote}”</blockquote>
              <figcaption className="text-sm">
                <span className="font-medium">{t.name}</span>
                <span className="block text-muted-foreground">
                  {t.role}, {t.company}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
