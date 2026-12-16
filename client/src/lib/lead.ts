/**
 * Envio do formulário de contato para /api/lead (Cloudflare Pages Function).
 */
import { attributionFields, fbcValue, fbpValue, readAttribution } from './attribution';
import { readConsent } from './consent';

export interface LeadInput {
  nome: string;
  whatsapp: string;
  empresa: string;
  desafio: string;
  email: string;
}

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

export function newEventId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export const onlyDigits = (v: string) => v.replace(/\D/g, '');

/** Máscara leve de celular brasileiro: (47) 99999-9999. */
export function formatPhone(value: string): string {
  let d = onlyDigits(value);
  if (d.startsWith('55') && d.length > 11) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Validação com mensagens em português simples. */
export function validateLead(v: LeadInput): LeadErrors {
  const e: LeadErrors = {};
  if (v.nome.trim().length < 2) e.nome = 'Escreva seu nome.';
  const phone = onlyDigits(v.whatsapp);
  if (phone.length < 10 || phone.length > 13) e.whatsapp = 'Confira o número do WhatsApp, com DDD. Ex.: (47) 99999-9999.';
  if (v.empresa.trim().length < 2) e.empresa = 'Escreva o nome da empresa.';
  if (v.desafio.trim().length < 5) e.desafio = 'Conte em poucas palavras o que você quer resolver.';
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) {
    e.email = 'Esse e-mail parece incompleto. Pode deixar em branco se preferir.';
  }
  return e;
}

export interface LeadSubmitResult {
  ok: boolean;
  /** Mensagem para mostrar quando ok = false. */
  message?: string;
}

export async function submitLead(
  input: LeadInput,
  eventId: string,
  formName: string,
  honeypot = '',
): Promise<LeadSubmitResult> {
  const attr = readAttribution();
  const body = {
    ...input,
    nome: input.nome.trim(),
    empresa: input.empresa.trim(),
    desafio: input.desafio.trim(),
    email: input.email.trim(),
    event_id: eventId,
    formulario: formName,
    pagina: location.pathname,
    url: location.href.slice(0, 500),
    consentimento_marketing: readConsent() === 'granted',
    fbp: fbpValue() ?? '',
    fbc: fbcValue(attr) ?? '',
    ...attributionFields(attr),
    website: honeypot, // armadilha para robôs: pessoas nunca preenchem
  };
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    });
    if (res.ok) return { ok: true };
    let message = '';
    try {
      message = ((await res.json()) as { mensagem?: string }).mensagem ?? '';
    } catch {
      /* resposta sem JSON */
    }
    return {
      ok: false,
      message: message || 'Não conseguimos enviar agora. Seus dados continuam aqui: tente de novo ou fale pelo WhatsApp.',
    };
  } catch {
    return {
      ok: false,
      message: 'Parece que a internet caiu. Seus dados continuam aqui: tente de novo ou fale pelo WhatsApp.',
    };
  }
}
