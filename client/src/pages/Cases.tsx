import { PageHero } from '@/components/PageHero';
import { Testimonials } from '@/components/Testimonials';
import { CaseCard } from '@/components/CaseCard';
import { ContactBlock, Reveal, Section } from '@/components/Section';
import { CASES } from '@/lib/cases';

export default function Cases() {
  return (
    <>
      <PageHero
        eyebrow="Portfólio"
        title="Projetos no ar"
        description="Sistemas e sites que construímos e que estão funcionando hoje. Sem logo de enfeite: só o que existe e pode ser visto."
        actions="none"
      />

      <Section labelledBy="lista-titulo" className="pt-0 md:pt-0" bordered={false}>
        <h2 id="lista-titulo" className="sr-only">
          Projetos
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <CaseCard item={c} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Testimonials />

      <ContactBlock
        formName="portfolio-rodape"
        title="O próximo projeto pode ser o da sua empresa"
      />
    </>
  );
}
