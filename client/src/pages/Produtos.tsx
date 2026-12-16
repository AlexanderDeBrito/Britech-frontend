import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { PageHero } from '@/components/PageHero';
import { ButtonLink } from '@/components/Button';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { ProductShot } from '@/components/ProductShot';
import { VideoPlayer } from '@/components/DagVideo';
import { ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { LANCAMENTOS, PRODUCTS, RAZAO_SHOTS, RAZAO_TEASER } from '@/lib/products';

const PRINCIPLES = [
  {
    title: 'Validação antes do lançamento',
    text: 'Cada produto passa por um piloto com os primeiros clientes, medindo o resultado com dados reais antes de ir para o mercado.',
  },
  {
    title: 'Contratação simples',
    text: 'A proposta é assinar pelo site e começar a usar, sem projeto de implantação e sem fidelidade.',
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
        title="Software pronto, para uma tarefa específica"
        description="Além dos projetos sob medida, a Britech desenvolve produtos próprios: ferramentas focadas numa tarefa repetitiva, que a IA faz bem quando alguém de confiança revisa o resultado."
        actions={
          <ButtonLink href={ROUTES.produtoLancamentos} size="lg">
            Conhecer o Razão
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        }
      />

      <Section labelledBy="lista-titulo">
        <SectionHeader
          id="lista-titulo"
          eyebrow="Em validação"
          title="Começando por escritórios de contabilidade"
          lead="Um produto e um público de cada vez. Os próximos vêm depois que este estiver provado com clientes reais."
        />
        <ul className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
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
            <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-border-strong p-8">
              <h3 className="mb-3 text-lg">Próximos produtos</h3>
              <p className="text-muted-foreground">
                Estamos estudando outras tarefas do dia a dia de escritórios contábeis, como a cobrança de documentos dos
                clientes pelo WhatsApp. Se você tem uma dor que mereceria um produto, conte para a gente.
              </p>
              <Link href={ROUTES.contato} className="mt-6 inline-flex items-center gap-2 font-medium text-primary no-underline">
                Fale conosco
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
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
        title="Tem um escritório de contabilidade? Teste com 1 extrato"
        text="Mande um extrato de um cliente, com os dados sensíveis cobertos, e veja os lançamentos classificados no plano de contas dele."
        whatsappMessage={WHATSAPP_MESSAGES.lancamentosTeste}
      />
    </>
  );
}
