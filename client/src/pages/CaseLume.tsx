import { useId, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { BrowserFrame } from '@/components/BrowserFrame';
import { buttonClass } from '@/components/Button';
import { PageHero } from '@/components/PageHero';
import { ContactBlock, Reveal, Section, SectionHeader, StepNumber } from '@/components/Section';
import { LUME_URL, ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';

const IMG = '/images/portfolio';

/** Como a Lume funciona, nas palavras da própria plataforma. */
const STEPS = [
  {
    title: 'A agência envia o material',
    text: 'Para cada cliente, a agência sobe o que já tem: briefing, textos, fotos, dados do negócio. A Lume chama isso de insumos.',
  },
  {
    title: 'A IA monta a página',
    text: 'A página é escrita a partir dos insumos e só cita fatos que estão escritos neles. Trecho sem fonte é apontado para revisão. Dá também para montar com uma copy que o cliente já tem.',
  },
  {
    title: 'A agência revisa e publica',
    text: 'Nada vai ao ar sem aprovação. Depois de aprovada, a página é publicada num endereço próprio ou no domínio do cliente.',
  },
];

const FEATURES = [
  ['Conta por agência', 'Cada agência tem a sua conta, os seus clientes e a sua equipe, cada pessoa com a própria senha.'],
  ['Guarda antes de publicar', 'Confere números, depoimentos e contraste, aponta trechos sem fonte e mostra tudo num relatório ao lado da prévia.'],
  ['Link de revisão', 'O cliente da agência aprova a página por um link de revisão. Só depois ela vai ao ar.'],
  ['Privacidade', 'Termos de uso, política de privacidade e termo de tratamento de dados (LGPD) já fazem parte da plataforma.'],
];

const SHOTS = [
  { src: 'chequetto-topo', alt: 'Topo do site do Dr. Thiago Chequetto, montado na Lume' },
  { src: 'chequetto-procedimentos', alt: 'Seção de procedimentos do site, em tema claro, com rinoplastia em destaque' },
  { src: 'chequetto-rosto', alt: 'Seção "O rosto como um conjunto", com fotos do Dr. Chequetto no consultório' },
  { src: 'chequetto-jornada', alt: 'Jornada do paciente em cinco etapas, da primeira conversa ao pós-operatório' },
];

/** Referências públicas de mercado. Não são resultados da Lume. */
const MARKET = [
  {
    value: '6,6%',
    label: 'é a taxa de conversão mediana de landing pages, somando todos os setores.',
    source: 'Unbounce, Conversion Benchmark Report (mais de 41 mil páginas)',
    href: 'https://unbounce.com/conversion-benchmark-report/',
  },
  {
    value: '7×',
    label: 'mais leads para empresas com 31 a 40 landing pages do que para as que têm até 5.',
    source: 'HubSpot, estudo com 4.000 empresas (correlação, não causa)',
    href: 'https://blog.hubspot.com/marketing/create-more-landing-pages',
  },
  {
    value: '+8,4%',
    label: 'de conversão no varejo quando o site no celular fica 0,1 segundo mais rápido.',
    source: 'Deloitte e Google, Milliseconds Make Millions',
    href: 'https://web.dev/case-studies/milliseconds-make-millions',
  },
];

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const num = (n: number, d = 0) => n.toLocaleString('pt-BR', { maximumFractionDigits: d });

function Field({
  label,
  value,
  onChange,
  suffix,
  step = 1,
  min = 0,
  max,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
  step?: number;
  min?: number;
  max?: number;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-input bg-background focus-within:border-primary">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
          className="h-11 w-full bg-transparent px-4 text-foreground outline-none"
        />
        {suffix && <span className="pr-4 font-mono text-xs text-muted-foreground">{suffix}</span>}
      </div>
    </div>
  );
}

/** Simulador com os números da própria empresa. Nada aqui é resultado da Lume. */
function Simulador() {
  const [visitas, setVisitas] = useState(1000);
  const [atual, setAtual] = useState(2);
  const [meta, setMeta] = useState(6.6);
  const [fechamento, setFechamento] = useState(20);
  const [ticket, setTicket] = useState(2000);

  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  const leadsHoje = visitas * (clamp(atual) / 100);
  const leadsMeta = visitas * (clamp(meta) / 100);
  const vendasHoje = leadsHoje * (clamp(fechamento) / 100);
  const vendasMeta = leadsMeta * (clamp(fechamento) / 100);
  const ganho = (vendasMeta - vendasHoje) * ticket;

  return (
    <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 md:p-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Seus números">
        <Field label="Visitas por mês na página" value={visitas} onChange={setVisitas} step={100} />
        <Field label="Ticket médio" value={ticket} onChange={setTicket} suffix="R$" step={100} />
        <Field label="Conversão hoje" value={atual} onChange={setAtual} suffix="%" step={0.1} max={100} />
        <Field label="Conversão que você quer testar" value={meta} onChange={setMeta} suffix="%" step={0.1} max={100} />
        <div className="sm:col-span-2">
          <Field
            label="Dos contatos, quantos viram venda"
            value={fechamento}
            onChange={setFechamento}
            suffix="%"
            step={1}
            max={100}
          />
        </div>
        <p className="text-xs text-muted-foreground sm:col-span-2">
          Os valores iniciais são só um exemplo. Troque pelos da sua empresa. A conversão de 6,6% é a mediana do
          mercado (Unbounce).
        </p>
      </form>

      <div className="flex flex-col justify-center gap-6" aria-live="polite">
        <dl className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">Contatos por mês hoje</dt>
            <dd className="mt-1 font-mono text-2xl">{num(leadsHoje)}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">Com a conversão testada</dt>
            <dd className="mt-1 font-mono text-2xl text-primary">{num(leadsMeta)}</dd>
          </div>
        </dl>
        <div className="rounded-xl border border-border-strong bg-background p-5">
          <p className="text-sm text-muted-foreground">Faturamento a mais por mês, com os mesmos anúncios</p>
          <p className="mt-2 font-display text-h2 text-primary">{ganho > 0 ? brl(ganho) : brl(0)}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Conta simples: visitas × conversão × fechamento × ticket. É uma simulação com os seus números, não uma
            promessa.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CaseLume() {
  return (
    <>
      <PageHero
        eyebrow="Case · Lume"
        title="Lume: páginas de captação montadas com IA, sem inventar nada"
        description="Uma plataforma para agências criarem sites e landing pages dos seus clientes a partir do material que já têm. Abaixo, duas páginas geradas nela: a Clínica Sorriso Norte e o site do Dr. Thiago Chequetto."
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={LUME_URL} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'lg')}>
              Conhecer a Lume
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        }
        whatsappMessage={WHATSAPP_MESSAGES.lume}
        aside={
          <BrowserFrame>
            <img
              src={`${IMG}/lume-biblioteca.webp`}
              alt="Biblioteca da Lume: a página da Clínica Sorriso Norte em prévia, com cor da marca, troca entre celular e computador e o relatório da guarda"
              width={1280}
              height={609}
              fetchPriority="high"
              className="w-full"
            />
          </BrowserFrame>
        }
      >
        <Link
          href={ROUTES.cases}
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground no-underline hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Todo o portfólio
        </Link>
      </PageHero>

      <Section labelledBy="o-que-e-titulo">
        <SectionHeader
          id="o-que-e-titulo"
          eyebrow="O que é a Lume"
          title="Do material do cliente à página no ar"
          lead="A Lume monta páginas de captação com apoio de IA e publica essas páginas num endereço próprio ou no domínio do cliente. A agência continua decidindo o que vai ao ar."
        />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {STEPS.map(({ title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="border-t border-border-strong pt-6">
              <StepNumber n={i + 1} />
              <h3 className="mb-3 mt-4">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {FEATURES.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-2 text-base">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="sorriso-titulo">
        <SectionHeader
          id="sorriso-titulo"
          eyebrow="Gerada na Lume · Clínica Sorriso Norte"
          title="Uma página de clínica odontológica, pronta para revisar"
          lead="Página de referência da biblioteca da Lume, montada com dados de exemplo de uma clínica em Florianópolis. Mostra o que a plataforma entrega: a oferta clara no topo, os diferenciais em destaque e o botão para agendar a avaliação."
        />
        <figure>
          <BrowserFrame>
            <img
              src={`${IMG}/sorriso-norte.webp`}
              alt="Topo da página da Clínica Sorriso Norte: título sobre implante e aparelho na Trindade, com orçamento por escrito, e um quadro com radiografia no dia, parcelamento em 12 vezes e dentistas com registro no CRO-SC"
              width={1183}
              height={650}
              loading="lazy"
              decoding="async"
              className="w-full"
            />
          </BrowserFrame>
          <figcaption className="mt-4 text-xs text-muted-foreground">
            A Clínica Sorriso Norte é uma página de referência com dados de exemplo, não um cliente.
          </figcaption>
        </figure>
        <div className="mt-14 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {[
            ['Cor da marca', 'A agência escolhe uma cor e a Lume refaz a paleta inteira da página a partir dela.'],
            ['Celular e computador', 'A prévia troca entre as duas telas, para revisar a página do jeito que o visitante vai ver.'],
            ['Relatório da guarda', 'Ao lado da prévia, a lista do que foi conferido. Aqui, nenhum bloqueio nas 17 regras, e o lembrete de revisar a política de privacidade com o jurídico do cliente.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="border-t border-border-strong pt-6">
              <h3 className="mb-3">{t}</h3>
              <p className="text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="chequetto-titulo">
        <SectionHeader
          id="chequetto-titulo"
          eyebrow="Gerado na Lume · Dr. Thiago Chequetto"
          title="Um site de cirurgia facial, claro, sóbrio e dentro das regras"
          lead="Cirurgião facial e otorrinolaringologista com consultório em São Paulo e Taubaté. O site foi montado na Lume a partir do material do consultório e ajustado para as regras de publicidade médica do CFM."
        />
        <div className="grid gap-x-8 gap-y-8 md:grid-cols-3">
          {[
            ['Páginas', 'Início, Rinoplastia, outros procedimentos (otoplastia, mentoplastia e lipoenxertia), Sobre e Conteúdos.'],
            ['Regras do CFM', 'Textos sem promessa de resultado, legenda nas imagens geradas por IA e aviso de riscos no rodapé (Resolução CFM nº 2.336/2023).'],
            ['Feito para o celular', 'Agendamento direto pelo WhatsApp, com botão fixo no celular, e layout pensado primeiro para a tela pequena.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="border-t border-border-strong pt-6">
              <h3 className="mb-3">{t}</h3>
              <p className="text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SHOTS.map((s) => (
            <figure key={s.src}>
              <BrowserFrame>
                <img
                  src={`${IMG}/${s.src}.webp`}
                  alt={s.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </BrowserFrame>
            </figure>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr_1fr]">
          <figure>
            <BrowserFrame>
              <img
                src={`${IMG}/chequetto-rinoplastia.webp`}
                alt="Página de rinoplastia do site do Dr. Chequetto"
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </BrowserFrame>
          </figure>
          {[
            ['chequetto-celular-topo', 'Topo do site no celular'],
            ['chequetto-celular-b', 'Lista de procedimentos no celular, em tema claro'],
          ].map(([src, alt]) => (
            <figure key={src} className="mx-auto w-full max-w-[220px] md:max-w-none">
              <div className="overflow-hidden rounded-[1.75rem] border border-border-strong bg-background p-1.5">
                <img
                  src={`${IMG}/${src}.webp`}
                  alt={alt}
                  width={390}
                  height={844}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[390/844] w-full rounded-[1.4rem] object-cover object-top"
                />
              </div>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Imagens do site com autorização do cliente. Fotos do Dr. Chequetto e do consultório são próprias; as
          ilustrativas estão marcadas no próprio site.
        </p>
      </Section>

      <Section labelledBy="potencial-titulo">
        <SectionHeader
          id="potencial-titulo"
          eyebrow="Potencial"
          title="Quanto uma página melhor pode mudar o faturamento"
          lead="Para empresas que vendem com site e landing page, cada ponto de conversão vira mais contatos com o mesmo investimento em anúncio. Abaixo, números públicos do mercado e uma conta com os seus números."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {MARKET.map((m) => (
            <div key={m.value} className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-h2 text-primary">{m.value}</p>
              <p className="mt-3 flex-1 text-muted-foreground">{m.label}</p>
              <a
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground no-underline hover:text-foreground"
              >
                {m.source}
                <ArrowUpRight size={12} aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Referências do mercado, não resultados da Lume. Cada negócio tem a sua taxa; o jeito certo é medir antes e
          depois.
        </p>

        <h3 className="mb-6 mt-14 text-lg">Simule com os seus números</h3>
        <Simulador />
      </Section>

      <ContactBlock
        formName="case-lume-rodape"
        title="Quer páginas assim para os seus clientes?"
        text="Conte como a sua agência ou empresa cria páginas hoje. No diagnóstico grátis a gente mostra a Lume e vê se ela encaixa no seu processo."
        whatsappMessage={WHATSAPP_MESSAGES.lume}
      />
    </>
  );
}
