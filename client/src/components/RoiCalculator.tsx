import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { buttonClass } from './Button';
import { DiagnosticoCta } from './DiagnosticoCta';
import { Section, SectionHeader } from './Section';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppLink';
import { WHATSAPP_MESSAGES } from '@/lib/contact';

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const num = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
  hint,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  format: (n: number) => string;
  hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm text-primary">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={format(value)}
        className="w-full accent-primary"
      />
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

/**
 * Calculadora de ROI Britech. Todas as premissas ficam visíveis na tela; os
 * valores iniciais são só exemplo. Nada aqui é resultado de cliente.
 */
export function RoiCalculator() {
  const [pessoas, setPessoas] = useState(3);
  const [horas, setHoras] = useState(40);
  const [custoHora, setCustoHora] = useState(35);
  const [automatizavel, setAutomatizavel] = useState(50);
  const [leads, setLeads] = useState(30);
  const [conversao, setConversao] = useState(10);
  const [ticket, setTicket] = useState(1500);

  const custoManual = pessoas * horas * custoHora;
  const economia = custoManual * (automatizavel / 100);
  const vendasRecuperaveis = leads * (conversao / 100);
  const receitaEmRisco = vendasRecuperaveis * ticket;

  return (
    <Section labelledBy="roi-titulo">
      <SectionHeader
        id="roi-titulo"
        eyebrow="Calculadora"
        title="Quanto a operação manual custa para a sua empresa"
        lead="Mexa nos números da sua empresa e veja uma estimativa do custo das tarefas manuais e do que fica na mesa com lead sem resposta rápida."
      />
      <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 md:p-8 lg:grid-cols-2 lg:gap-12">
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()} aria-label="Seus números">
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 font-mono text-xs text-muted-foreground">Tarefas manuais</legend>
            <Slider label="Pessoas envolvidas" value={pessoas} onChange={setPessoas} min={1} max={50} format={num} />
            <Slider
              label="Horas manuais por pessoa, por mês"
              value={horas}
              onChange={setHoras}
              min={1}
              max={160}
              format={(n) => `${num(n)} h`}
            />
            <Slider
              label="Custo médio da hora"
              value={custoHora}
              onChange={setCustoHora}
              min={10}
              max={200}
              step={5}
              format={brl}
              hint="Salário mais encargos, dividido pelas horas trabalhadas no mês."
            />
            <Slider
              label="Parte dessas horas que dá para automatizar"
              value={automatizavel}
              onChange={setAutomatizavel}
              min={10}
              max={90}
              step={5}
              format={(n) => `${n}%`}
              hint="Premissa sua. No diagnóstico a gente mede essa parte no seu processo real."
            />
          </fieldset>
          <fieldset className="flex flex-col gap-5 border-t border-border pt-6">
            <legend className="mb-1 font-mono text-xs text-muted-foreground">Leads sem resposta rápida</legend>
            <Slider
              label="Leads por mês sem resposta rápida"
              value={leads}
              onChange={setLeads}
              min={0}
              max={500}
              step={5}
              format={num}
            />
            <Slider
              label="De cada 100 leads respondidos, quantos compram"
              value={conversao}
              onChange={setConversao}
              min={1}
              max={50}
              format={(n) => `${n}%`}
              hint="Use a taxa da sua empresa, se você souber."
            />
            <Slider
              label="Valor médio de uma venda"
              value={ticket}
              onChange={setTicket}
              min={100}
              max={20000}
              step={100}
              format={brl}
            />
          </fieldset>
        </form>

        <div className="flex flex-col gap-5" aria-live="polite">
          <div className="rounded-xl border border-border p-5">
            <p className="text-sm text-muted-foreground">Custo mensal das tarefas manuais</p>
            <p className="mt-1 font-display text-h3">{brl(custoManual)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {num(pessoas)} pessoas × {num(horas)} h × {brl(custoHora)} por hora
            </p>
          </div>
          <div className="rounded-xl border border-border-strong bg-background p-5">
            <p className="text-sm text-muted-foreground">Potencial de economia por mês</p>
            <p className="mt-1 font-display text-h2 text-primary">{brl(economia)}</p>
            <p className="mt-1 text-xs text-muted-foreground">{automatizavel}% do custo das tarefas manuais</p>
          </div>
          <div className="rounded-xl border border-border-strong bg-background p-5">
            <p className="text-sm text-muted-foreground">Vendas que podem estar ficando na mesa, por mês</p>
            <p className="mt-1 font-display text-h2 text-primary">{brl(receitaEmRisco)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {num(leads)} leads × {conversao}% × {brl(ticket)} por venda
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            Estimativa indicativa, feita só com os números que você colocou acima. Não é promessa de resultado: o
            diagnóstico grátis valida o caso real da sua empresa.
          </p>
          <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <DiagnosticoCta className={buttonClass('primary', 'lg')}>
              Validar no diagnóstico grátis
              <ArrowRight size={18} aria-hidden="true" />
            </DiagnosticoCta>
            <WhatsAppLink message={WHATSAPP_MESSAGES.calculadora} className={buttonClass('secondary', 'lg')}>
              <WhatsAppIcon size={18} className="text-whatsapp" />
              Mandar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
