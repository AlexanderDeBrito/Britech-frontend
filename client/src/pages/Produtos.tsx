import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { ButtonLink, buttonClass } from '@/components/Button';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { ProductShot } from '@/components/ProductShot';
import { AllegroChat } from '@/components/AllegroChat';
import { VideoPlayer } from '@/components/DagVideo';
import { ESCUDO_URL, ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { LANCAMENTOS, PRODUCTS, RAZAO_SHOTS, RAZAO_TEASER } from '@/lib/products';

const PRINCIPLES = [
  {
    title: 'Usado antes de vendido',
    text: 'Cada produto passa por uso real antes de ir para o mercado: na própria Britech, como o Allegro IA, ou num piloto com os primeiros clientes.',
  },
  {
    title: 'IA que segue regra',
    text: 'Os produtos só trabalham com o que a empresa definiu ou enviou. Quando falta informação, avisam em vez de inventar.',
  },
  {
    title: 'IA com revisão humana',
    text: 'A IA faz o trabalho repetitivo e mostra o quanto confia em cada resultado. Quem decide é você.',
  },
];

export default function Produtos() {
  return (
    <>
      <PageHero
        eyebrow="Produtos"
        title="Produtos próprios, cada um para uma tarefa"
        description="Além dos projetos sob medida, a Britech desenvolve produtos próprios: ferramentas focadas numa tarefa repetitiva, com IA que segue regra, não inventa e chama o time quando precisa."
        actions={
          <ButtonLink href={ROUTES.produtoAllegro} size="lg">
            Conhecer o Allegro IA
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        }
      />

      <Section labelledBy="lista-titulo">
        <SectionHeader
          id="lista-titulo"
          eyebrow="Nossos produtos"
          title="Um produto para cada tarefa"
          lead="Cada um resolve uma tarefa do dia a dia de um público específico. O status de cada produto está no card."
        />
        <ul className="grid gap-6 lg:grid-cols-2">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
                {p.slug === 'allegro-ia' && (
                  <div className="mb-8">
                    <AllegroChat />
                  </div>
                )}
                {p.image && (
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    loading="lazy"
                    decoding="async"
                    className="mb-8 w-full rounded-xl border border-border"
                  />
                )}
                {p.slug === LANCAMENTOS.slug &&
                  (RAZAO_TEASER ? (
                    <VideoPlayer video={RAZAO_TEASER} className="mb-8" />
                  ) : (
                    <ProductShot shot={RAZAO_SHOTS.revisao} sizes="(min-width: 1024px) 640px, 100vw" className="mb-8" />
                  ))}
                <p className="mb-4 font-mono text-xs text-primary">{p.status}</p>
                <p className="mb-1 text-sm text-muted-foreground">{p.audience}</p>
                <h3 className="mb-1 text-h2">
                  <Link href={p.href} className="text-foreground no-underline hover:text-primary">
                    {p.name}
                  </Link>
                </h3>
                <p className="mb-5 text-sm text-muted-foreground">
                  {p.descriptor}
                  {p.provisionalName && <span> · nome provisório</span>}
                </p>
                <p className="mb-3 text-lg font-medium">{p.tagline}</p>
                <p className="mb-8 text-muted-foreground">{p.summary}</p>
                <ButtonLink href={p.href} className="mt-auto self-start">
                  Conhecer o produto
                  <ArrowRight size={18} aria-hidden="true" />
                </ButtonLink>
              </article>
            </li>
          ))}
          <li>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
              <p className="mb-4 font-mono text-xs text-primary">Acesso antecipado</p>
              <p className="mb-1 text-sm text-muted-foreground">Pequenas e médias empresas</p>
              <h3 className="mb-1 text-h2">
                <a href={ESCUDO_URL} className="text-foreground no-underline hover:text-primary">
                  Escudo IA
                </a>
              </h3>
              <p className="mb-5 text-sm text-muted-foreground">Governança de IA e LGPD</p>
              <p className="mb-3 text-lg font-medium">Use IA na sua empresa sem vazar dados de clientes.</p>
              <p className="mb-8 text-muted-foreground">
                Política de uso de IA, alertas de dados sensíveis e controle, para a empresa usar IA com segurança e em
                dia com a LGPD.
              </p>
              <a href={ESCUDO_URL} className={`${buttonClass('primary')} mt-auto self-start`}>
                Conhecer o Escudo IA
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </article>
          </li>
        </ul>
      </Section>

      <Section labelledBy="como-titulo">
        <SectionHeader
          id="como-titulo"
          eyebrow="Como fazemos produto"
          title="A mesma engenharia dos projetos sob medida"
          lead="Os produtos nascem da experiência com sistemas regulados, pagamentos e SaaS, com o mesmo cuidado com qualidade."
        />
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-2 mt-4 text-lg">{p.title}</h3>
              <p className="text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <ContactBlock
        formName="produtos-rodape"
        title="Quer saber qual produto encaixa na sua empresa?"
        text="No diagnóstico grátis a gente entende a sua rotina e mostra se um produto pronto resolve ou se vale um sistema sob medida."
        whatsappMessage={WHATSAPP_MESSAGES.diagnostico}
      />
    </>
  );
}
