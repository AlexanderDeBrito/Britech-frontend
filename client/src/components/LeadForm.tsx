import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link } from 'wouter';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { HaloInput, HaloTextarea } from '@/components/ui/halo-input';
import { Button, buttonClass } from '@/components/Button';
import { WhatsAppIcon } from '@/components/WhatsAppLink';
import { LEAD_ABRIR_WHATSAPP, ROUTES } from '@/lib/contact';
import { attributionFields } from '@/lib/attribution';
import {
  formatPhone,
  newEventId,
  submitLead,
  validateLead,
  type LeadErrors,
  type LeadInput,
} from '@/lib/lead';
import { trackLead } from '@/lib/pixels';
import { originCode, whatsappHref } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

/** Textos prontos para links como /contato/?assunto=teste-lancamentos. */
const PRESETS: Record<string, string> = {
  'pre-venda-lancamentos':
    'Tenho um escritório de contabilidade e quero entrar na pré-venda do Razão (assistente de lançamentos). Sistema contábil que usamos: ',
  'teste-lancamentos':
    'Tenho um escritório de contabilidade e quero testar o Razão com 1 extrato (com os dados sensíveis cobertos). Sistema contábil que usamos: ',
  dag: 'Tenho um time de tecnologia e quero entender como o DAG funcionaria aqui. Hoje desenvolvemos assim: ',
};

const EMPTY: LeadInput = { nome: '', whatsapp: '', empresa: '', desafio: '', email: '' };

type Status = 'idle' | 'sending' | 'success' | 'error';

function leadMessage(v: LeadInput) {
  return [
    `Olá! Sou ${v.nome.trim()}, da ${v.empresa.trim()}. Acabei de pedir o diagnóstico grátis pelo site.`,
    `Principal desafio: ${v.desafio.trim()}`,
  ].join('\n');
}

export interface LeadFormProps {
  /** Nome do formulário que segue com o lead (ex.: "home-topo"). */
  formName: string;
  /** Lê ?assunto= da URL para já preencher o desafio. */
  usePresets?: boolean;
  /** Texto do botão. */
  submitText?: string;
  className?: string;
}

export function LeadForm({
  formName,
  usePresets = false,
  submitText = 'Agendar diagnóstico grátis',
  className,
}: LeadFormProps) {
  const uid = useId();
  const reduceMotion = useReducedMotion();
  const [values, setValues] = useState<LeadInput>(EMPTY);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [hidden, setHidden] = useState<Record<string, string>>({});
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const eventIdRef = useRef<string | null>(null);
  const whatsappOpenedRef = useRef(false);
  const lastSentRef = useRef<LeadInput | null>(null);

  // Campos escondidos de origem: só no navegador, depois de montar.
  useEffect(() => {
    setHidden(attributionFields());
    if (!usePresets) return;
    const assunto = new URLSearchParams(location.search).get('assunto');
    const preset = assunto ? PRESETS[assunto] : undefined;
    if (preset) setValues((prev) => (prev.desafio ? prev : { ...prev, desafio: preset }));
  }, [usePresets]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const id = (name: string) => `${uid}-${name}`;

  const update = (name: keyof LeadInput, value: string) => {
    setValues((prev) => ({ ...prev, [name]: name === 'whatsapp' ? formatPhone(value) : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validateLead(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof LeadInput)[])[0];
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }

    // Mesmo conteúdo reenviado (nova tentativa depois de erro): mesmo event_id,
    // e o servidor e os pixels não contam duas vezes.
    const same = lastSentRef.current && JSON.stringify(lastSentRef.current) === JSON.stringify(values);
    if (!eventIdRef.current || !same) eventIdRef.current = newEventId();
    lastSentRef.current = values;
    const eventId = eventIdRef.current;
    const code = originCode();

    // Abre o WhatsApp no próprio clique (depois o navegador bloquearia a janela).
    if (LEAD_ABRIR_WHATSAPP && !whatsappOpenedRef.current) {
      whatsappOpenedRef.current = true;
      window.open(whatsappHref(leadMessage(values), code), '_blank', 'noopener');
    }

    setStatus('sending');
    setServerMessage('');
    const result = await submitLead(values, eventId, formName, honeypotRef.current?.value ?? '');
    if (result.ok) {
      trackLead(eventId, code);
      setStatus('success');
    } else {
      setServerMessage(result.message ?? '');
      setStatus('error');
    }
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setStatus('idle');
    eventIdRef.current = null;
    lastSentRef.current = null;
    whatsappOpenedRef.current = false;
  }

  const field = (name: keyof LeadInput) => ({
    id: id(name),
    name,
    value: values[name],
    invalid: Boolean(errors[name]),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? id(`${name}-erro`) : undefined,
  });

  const errorText = (name: keyof LeadInput) =>
    errors[name] ? (
      <p id={id(`${name}-erro`)} className="mt-1.5 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const labelClass = 'mb-1.5 block text-sm font-medium text-foreground';
  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.3, ease: [0.2, 0.7, 0.2, 1] as const },
      };

  return (
    <div className={cn('relative', className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <m.div key="ok" {...motionProps} className="py-6" role="status">
            <span className="mb-5 inline-flex size-11 items-center justify-center rounded-full bg-primary-soft text-primary">
              <Check size={22} aria-hidden="true" />
            </span>
            <h3 ref={successRef} tabIndex={-1} className="mb-3 outline-none">
              Recebemos! Te chamo no WhatsApp em até 1 dia útil.
            </h3>
            <p className="mb-6 text-muted-foreground">
              {LEAD_ABRIR_WHATSAPP
                ? 'Abrimos o WhatsApp com a sua mensagem já escrita. Se a janela não abriu, use o botão abaixo.'
                : 'Se quiser adiantar a conversa, chame agora pelo WhatsApp.'}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref(leadMessage(values), originCode())}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass('primary', 'lg')}
              >
                <WhatsAppIcon size={18} />
                Abrir o WhatsApp
              </a>
              <Button variant="ghost" onClick={reset}>
                Enviar outro pedido
              </Button>
            </div>
          </m.div>
        ) : (
          <m.form
            key="form"
            {...motionProps}
            action="/api/lead"
            method="post"
            noValidate
            onSubmit={onSubmit}
            aria-describedby={id('lgpd')}
            className="grid gap-4"
          >
            <input type="hidden" name="formulario" value={formName} />
            {Object.entries(hidden).map(([k, v]) => (
              <input key={k} type="hidden" name={k} value={v} />
            ))}
            {/* Armadilha para robôs: invisível para pessoas. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={id('website')}>Não preencha este campo</label>
              <input ref={honeypotRef} id={id('website')} name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={id('nome')} className={labelClass}>
                  Seu nome
                </label>
                <HaloInput
                  {...field('nome')}
                  autoComplete="name"
                  onChange={(e) => update('nome', e.target.value)}
                />
                {errorText('nome')}
              </div>
              <div>
                <label htmlFor={id('whatsapp')} className={labelClass}>
                  WhatsApp com DDD
                </label>
                <HaloInput
                  {...field('whatsapp')}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="(47) 99999-9999"
                  onChange={(e) => update('whatsapp', e.target.value)}
                />
                {errorText('whatsapp')}
              </div>
            </div>

            <div>
              <label htmlFor={id('empresa')} className={labelClass}>
                Empresa
              </label>
              <HaloInput
                {...field('empresa')}
                autoComplete="organization"
                onChange={(e) => update('empresa', e.target.value)}
              />
              {errorText('empresa')}
            </div>

            <div>
              <label htmlFor={id('desafio')} className={labelClass}>
                Principal desafio hoje
              </label>
              <HaloTextarea
                {...field('desafio')}
                rows={3}
                placeholder="Ex.: perdemos pedidos no WhatsApp, o controle é em planilha…"
                onChange={(e) => update('desafio', e.target.value)}
              />
              {errorText('desafio')}
            </div>

            <div>
              <label htmlFor={id('email')} className={labelClass}>
                E-mail <span className="font-normal text-muted-foreground">(opcional)</span>
              </label>
              <HaloInput
                {...field('email')}
                type="email"
                inputMode="email"
                autoComplete="email"
                onChange={(e) => update('email', e.target.value)}
              />
              {errorText('email')}
            </div>

            {status === 'error' && serverMessage && (
              <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
                {serverMessage}
              </p>
            )}

            <div className="mt-1">
              <Button type="submit" size="lg" className="w-full whitespace-normal leading-tight" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    Enviando…
                  </>
                ) : (
                  <>
                    {submitText}
                    <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </Button>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Grátis e sem compromisso. Resposta em até 1 dia útil.
              </p>
            </div>

            <p id={id('lgpd')} className="text-xs leading-relaxed text-muted-foreground">
              Usamos estes dados só para responder ao seu pedido, conforme a LGPD. Saiba mais na{' '}
              <Link href={ROUTES.privacidade} className="link">
                Política de Privacidade
              </Link>
              .
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
