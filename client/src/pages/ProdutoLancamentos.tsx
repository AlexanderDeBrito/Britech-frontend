import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { FaqSection } from '@/components/FaqSection';
import { ButtonLink, buttonClass } from '@/components/Button';
import { ContactBlock, Eyebrow, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppLink';
import { ProductShot } from '@/components/ProductShot';
import { VideoPlayer } from '@/components/DagVideo';
import { ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { LANCAMENTOS, LANCAMENTOS_FAQ, RAZAO_SHOTS, RAZAO_VIDEO } from '@/lib/products';

/*
 * Regras desta página (PRD, seção 3): sem percentual de acerto, sem "100%
 * automático", "sem revisão" ou "substitui o analista", sem "integra com todos
 * os sistemas", sem data de lançamento, sem preço e sem nome de concorrente.
 */

const FLOW = [
  {
    shot: RAZAO_SHOTS.envio,
    title: 'Enviar extratos',
    text: 'Escolha o cliente e o mês e arraste os arquivos, vários de uma vez: PDF do banco, foto do extrato ou OFX. Cada um é lido e classificado no plano de contas daquele cliente, aprendendo com o histórico dele.',
  },
  {
    shot: RAZAO_SHOTS.revisao,
    title: 'Revisão com confiança',
    text: 'Cada movimento chega com a conta sugerida e o nível de confiança. O de confiança alta você aceita em lote; o de média ou baixa você aceita, altera ou ignora, vendo por que aquela conta foi sugerida.',
  },
  {
    shot: RAZAO_SHOTS.regras,
    title: 'Regras do analista',
    text: 'Quando você já sabe para onde vai um lançamento, cria uma regra: "quando a descrição contém…, lançar em…". A regra vence a sugestão automática e vale para os próximos extratos.',
  },
  {
    shot: RAZAO_SHOTS.exportacoes,
    title: 'Exportar',
    text: 'Com a revisão feita, gere o arquivo para importar no sistema contábil do escritório. Os formatos de cada sistema estão em validação: diga qual você usa para priorizarmos.',
  },
];

const MODEL = [
  ['Contratação pelo site', 'Assinatura mensal, contratada direto no site.'],
  ['Sem fidelidade', 'Cancele quando quiser.'],
  ['Sem implantação', 'Sem projeto nem treinamento longo para começar a usar.'],
];

const STATUS = [
  ['Em validação', 'Piloto com os primeiros escritórios, medindo o resultado com extratos reais.'],
  ['Formatos de exportação', 'Estamos levantando os formatos dos sistemas contábeis. Diga qual você usa para priorizarmos.'],
  ['Em estudo', 'Cobrança de documentos dos clientes do escritório pelo WhatsApp.'],
];

export default function ProdutoLancamentos() {
  return (
    <>
      <PageHero
        eyebrow={`Para escritórios de contabilidade · ${LANCAMENTOS.status}`}
        title="Pare de digitar extrato"
        description="O Razão (nome provisório) é o assistente de lançamentos de extrato da Britech, para escritórios contábeis de pequeno e médio porte. Você sobe o extrato bancário do cliente e recebe os lançamentos classificados no plano de contas dele, com a confiança de cada um, prontos para revisar e importar."
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppLink message={WHATSAPP_MESSAGES.lancamentosTeste} className={buttonClass('primary', 'lg')}>
              <WhatsAppIcon size={18} />
              Quero testar com 1 extrato
            </WhatsAppLink>
            <ButtonLink href={`${ROUTES.contato}?assunto=pre-venda-lancamentos`} variant="secondary" size="lg">
              Entrar na pré-venda
              <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
        }
      >
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {['PDF, foto ou OFX', 'Plano de contas de cada cliente', 'Confiança em cada lançamento'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check size={16} aria-hidden="true" className="text-primary" />
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container -mt-4 pb-20 md:pb-28">
        {RAZAO_VIDEO ? (
          <VideoPlayer video={RAZAO_VIDEO} className="mx-auto max-w-5xl" />
        ) : (
          <ProductShot shot={RAZAO_SHOTS.revisao} eager className="mx-auto max-w-5xl" />
        )}
      </div>

      <Section labelledBy="dor-titulo" className="py-16 md:py-20">
        <div className="max-w-4xl">
          <h2 id="dor-titulo" className="mb-6">
            Classificar e lançar extrato é tarefa de todo dia: repetitiva, demorada e sempre igual
          </h2>
          <p className="text-lead text-muted-foreground">
            Em vez de digitar movimento por movimento, o analista começa pelos lançamentos já classificados e gasta o
            tempo onde ele faz diferença: nos casos duvidosos.
          </p>
        </div>
      </Section>

      <Section labelledBy="como-titulo">
        <SectionHeader
          id="como-titulo"
          eyebrow="Como funciona"
          title="Do extrato ao arquivo de importação, em quatro telas"
          lead="Telas do protótipo de design do Razão, com dados fictícios. O produto está em validação com os primeiros escritórios."
        />
        <ol className="flex flex-col gap-20 md:gap-28">
          {FLOW.map(({ shot, title, text }, i) => (
            <li
              key={title}
              className={`grid items-center gap-8 lg:gap-12 ${
                i % 2 === 1 ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
              }`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <StepNumber n={i + 1} />
                <h3 className="mb-4 mt-4 text-h2">{title}</h3>
                <p className="text-lead text-muted-foreground">{text}</p>
              </div>
              <Reveal className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <ProductShot shot={shot} sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw" />
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="dif-titulo" className="py-16 md:py-20">
        <Eyebrow>A diferença</Eyebrow>
        <h2 id="dif-titulo" className="max-w-4xl">
          Conversor transforma PDF em OFX. Nós classificamos no plano de contas do cliente e mostramos a confiança.
        </h2>
      </Section>

      <Section labelledBy="quem-titulo">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <h2 id="quem-titulo" className="mb-4 text-h3">
              Para quem é
            </h2>
            <p className="mb-4 text-muted-foreground">
              Escritórios contábeis de pequeno e médio porte, com até 30 pessoas, e os analistas que fazem o fechamento
              mensal dos clientes.
            </p>
            <p className="text-muted-foreground">
              Feito para funcionar sem departamento de TI e sem projeto de implantação, do escritório com poucos
              analistas ao que já tem uma equipe inteira de fechamento.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <h2 className="mb-1 text-h3">Como vai ser contratar</h2>
            <p className="mb-6 text-sm text-muted-foreground">É assim que o produto está sendo desenhado.</p>
            <ul className="space-y-4">
              {MODEL.map(([title, text]) => (
                <li key={title} className="flex gap-3">
                  <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">{title}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="status-titulo">
        <SectionHeader
          id="status-titulo"
          eyebrow="Onde estamos"
          title="Em piloto, com os primeiros escritórios"
          lead="Preferimos dizer o que já existe e o que ainda está sendo construído."
        />
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {STATUS.map(([title, text], i) => (
            <li key={title} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-2 mt-4 text-lg">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 flex max-w-3xl gap-3 text-muted-foreground">
          <ShieldCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
          <span>
            Tratamento de dados conforme a LGPD. Para testar, cubra nomes, CPF/CNPJ e outros dados sensíveis do extrato
            antes de enviar.
          </span>
        </p>
      </Section>

      <FaqSection
        items={LANCAMENTOS_FAQ}
        title="Perguntas de quem tem escritório"
        lead="Respostas diretas, de quem ainda está em piloto."
      />

      <ContactBlock
        formName="razao-rodape"
        title="Teste com 1 extrato"
        text="Mande um extrato de um cliente, com os dados sensíveis cobertos, e veja os lançamentos classificados no plano de contas dele. Preço de lançamento em definição, com pré-venda para os primeiros escritórios."
        whatsappMessage={WHATSAPP_MESSAGES.lancamentosTeste}
      />
    </>
  );
}
