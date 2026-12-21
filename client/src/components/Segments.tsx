import { Check } from 'lucide-react';
import { Reveal, Section, SectionHeader } from './Section';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppLink';
import { SEGMENTS } from '@/lib/content';

/** Exemplos concretos por segmento, cada um com o WhatsApp já citando o segmento. */
export function Segments() {
  return (
    <Section labelledBy="segmentos-titulo">
      <SectionHeader
        id="segmentos-titulo"
        eyebrow="Onde a gente atua"
        title="Veja o seu processo aqui"
        lead="Exemplos do que automatizamos e construímos em cada tipo de empresa. Se o seu caso não está na lista, o diagnóstico grátis serve para isso."
      />
      <ul className="grid gap-6 md:grid-cols-2">
        {SEGMENTS.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={(i % 2) * 80}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-7">
              <h3 className="mb-3 text-lg">{s.name}</h3>
              <p className="mb-5 text-muted-foreground">{s.pain}</p>
              <p className="mb-3 font-mono text-xs text-muted-foreground">O que a gente faz</p>
              <ul className="mb-7 flex flex-col gap-2 text-sm">
                {s.build.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
              <WhatsAppLink
                message={s.whatsappMessage}
                className="mt-auto inline-flex items-center gap-2 self-start text-sm font-medium text-primary no-underline"
              >
                <WhatsAppIcon size={16} className="text-whatsapp" />
                Falar sobre {s.name.toLowerCase()}
              </WhatsAppLink>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
