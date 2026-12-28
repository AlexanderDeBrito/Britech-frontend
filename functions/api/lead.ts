/**
 * POST /api/lead — recebe o formulário de contato do site.
 *
 * Roda como Cloudflare Pages Function (pasta functions/ na raiz do projeto).
 * Para onde o lead vai depende das variáveis de ambiente configuradas no
 * Cloudflare Pages (Settings > Variables and Secrets). Nenhuma é obrigatória:
 *
 *   LEAD_WEBHOOK_URL      endereço do CRM/automação que recebe o lead em JSON
 *   LEAD_WEBHOOK_SECRET   (opcional) assina o corpo: cabeçalho X-Britech-Signature (HMAC-SHA256)
 *   RESEND_API_KEY        envia o lead por e-mail pelo Resend
 *   LEAD_EMAIL_TO         destino do e-mail (padrão: contato@britechsolucoes.com)
 *   LEAD_EMAIL_FROM       remetente (padrão: Site Britech <site@britechsolucoes.com>;
 *                         o domínio precisa estar verificado no Resend)
 *   META_PIXEL_ID         + META_CAPI_TOKEN: manda o Lead à API de Conversões da Meta,
 *                         com o MESMO event_id do navegador (a Meta conta um só)
 *   META_TEST_EVENT_CODE  (opcional) código de teste do Gerenciador de Eventos
 *
 * Respostas: 200 {ok:true, event_id, destinos} quando o lead foi aceito;
 * 422 quando falta algo no formulário; 502 quando havia destino configurado
 * e nenhum deles aceitou. O navegador só conta o Lead nos pixels com 200.
 */

interface Env {
  LEAD_WEBHOOK_URL?: string;
  LEAD_WEBHOOK_SECRET?: string;
  RESEND_API_KEY?: string;
  LEAD_EMAIL_TO?: string;
  LEAD_EMAIL_FROM?: string;
  META_PIXEL_ID?: string;
  META_CAPI_TOKEN?: string;
  META_TEST_EVENT_CODE?: string;
}

interface Ctx {
  request: Request;
  env: Env;
  waitUntil(promise: Promise<unknown>): void;
}

const MAX_BODY = 20_000;
const FETCH_TIMEOUT_MS = 8_000;
const META_API_VERSION = 'v21.0';

const ATTR_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'campaign_id',
  'adset_id',
  'ad_id',
  'fbclid',
  'gclid',
  'landing_page',
  'referrer',
  'ts',
];

type Fields = Record<string, string>;

const json = (status: number, data: unknown) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const text = (value: unknown, max = 500) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const digits = (v: string) => v.replace(/\D/g, '');

async function readFields(request: Request): Promise<{ fields: Fields; isForm: boolean } | null> {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return null;
  const type = request.headers.get('Content-Type') ?? '';
  const out: Fields = {};
  if (type.includes('application/json')) {
    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      return null;
    }
    if (!data || typeof data !== 'object') return null;
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
      if (typeof v === 'string') out[k] = v;
      else if (typeof v === 'boolean') out[k] = v ? 'true' : 'false';
    }
    return { fields: out, isForm: false };
  }
  // Formulário sem JavaScript (envio HTML comum).
  for (const [k, v] of new URLSearchParams(raw)) out[k] = v;
  return { fields: out, isForm: true };
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return true; // navegadores antigos e envios sem JS
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

function validate(f: Fields): string | null {
  if (text(f.nome).length < 2) return 'Escreva seu nome.';
  const phone = digits(text(f.whatsapp, 40));
  if (phone.length < 10 || phone.length > 13) return 'Confira o número do WhatsApp, com DDD.';
  if (text(f.empresa).length < 2) return 'Escreva o nome da empresa.';
  if (text(f.desafio, 2000).length < 5) return 'Conte em poucas palavras o que você quer resolver.';
  const email = text(f.email, 200);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return 'Confira o e-mail ou deixe em branco.';
  return null;
}

function isUuid(v: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
}

/** Telefone no formato internacional, só dígitos (Brasil por padrão). */
function phoneE164Digits(v: string) {
  const d = digits(v);
  return d.length <= 11 ? `55${d}` : d;
}

function buildLead(f: Fields, request: Request) {
  const pick = (prefix: string) =>
    Object.fromEntries(ATTR_KEYS.map((k) => [k, text(f[`${prefix}${k}`])]));
  const whatsappDigits = phoneE164Digits(text(f.whatsapp, 40));
  return {
    event_id: isUuid(text(f.event_id, 60)) ? text(f.event_id, 60) : crypto.randomUUID(),
    recebido_em: new Date().toISOString(),
    nome: text(f.nome, 120),
    whatsapp: whatsappDigits,
    whatsapp_link: `https://wa.me/${whatsappDigits}`,
    empresa: text(f.empresa, 160),
    desafio: text(f.desafio, 2000),
    email: text(f.email, 200).toLowerCase(),
    formulario: text(f.formulario, 60),
    pagina: text(f.pagina, 200),
    url: text(f.url, 500),
    consentimento_marketing: f.consentimento_marketing === 'true',
    origem: pick(''),
    primeiro_contato: pick('first_'),
    ultimo_contato: pick('last_'),
    navegador: text(request.headers.get('User-Agent') ?? '', 300),
  };
}

type Lead = ReturnType<typeof buildLead>;

export async function hmacHex(secret: string, body: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function sha256Hex(value: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function sendWebhook(env: Env, lead: Lead) {
  const body = JSON.stringify({ tipo: 'lead', ...lead });
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (env.LEAD_WEBHOOK_SECRET) headers['X-Britech-Signature'] = await hmacHex(env.LEAD_WEBHOOK_SECRET, body);
  const res = await fetch(env.LEAD_WEBHOOK_URL!, {
    method: 'POST',
    headers,
    body,
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`webhook respondeu ${res.status}`);
}

function emailText(lead: Lead) {
  const o = lead.origem;
  const linhas = [
    `Nome: ${lead.nome}`,
    `WhatsApp: +${lead.whatsapp} (${lead.whatsapp_link})`,
    `Empresa: ${lead.empresa}`,
    `E-mail: ${lead.email || '(não informado)'}`,
    '',
    'Principal desafio:',
    lead.desafio,
    '',
    `Formulário: ${lead.formulario} — página ${lead.pagina}`,
    `Origem (último contato): ${o.utm_source || '-'} / ${o.utm_medium || '-'} / ${o.utm_campaign || '-'}`,
    `Chegou por: ${o.landing_page || '-'}  |  veio de: ${o.referrer || 'acesso direto'}`,
    `Primeiro contato: ${lead.primeiro_contato.utm_source || '-'} / ${lead.primeiro_contato.utm_campaign || '-'} em ${lead.primeiro_contato.ts || '-'}`,
    `gclid: ${o.gclid || '-'}  fbclid: ${o.fbclid || '-'}  campaign_id: ${o.campaign_id || '-'}  adset_id: ${o.adset_id || '-'}  ad_id: ${o.ad_id || '-'}`,
    `event_id: ${lead.event_id}`,
    `Recebido em: ${lead.recebido_em}`,
  ];
  return linhas.join('\n');
}

async function sendEmail(env: Env, lead: Lead) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_EMAIL_FROM || 'Site Britech <site@britechsolucoes.com>',
      to: (env.LEAD_EMAIL_TO || 'contato@britechsolucoes.com').split(',').map((s) => s.trim()),
      ...(lead.email ? { reply_to: lead.email } : {}),
      subject: `Novo contato pelo site: ${lead.nome} (${lead.empresa})`,
      text: emailText(lead),
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Resend respondeu ${res.status}`);
}

async function sendMetaCapi(env: Env, lead: Lead, f: Fields, request: Request) {
  const userData: Record<string, unknown> = {
    ph: [await sha256Hex(lead.whatsapp)],
    client_user_agent: lead.navegador,
  };
  if (lead.email) userData.em = [await sha256Hex(lead.email)];
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) userData.client_ip_address = ip;
  const fbp = text(f.fbp, 200);
  const fbc = text(f.fbc, 300);
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.event_id,
        action_source: 'website',
        event_source_url: lead.url || undefined,
        user_data: userData,
        custom_data: { content_name: lead.formulario },
      },
    ],
  };
  if (env.META_TEST_EVENT_CODE) payload.test_event_code = env.META_TEST_EVENT_CODE;

  const url = `https://graph.facebook.com/${META_API_VERSION}/${encodeURIComponent(env.META_PIXEL_ID!)}/events?access_token=${encodeURIComponent(env.META_CAPI_TOKEN!)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Meta CAPI respondeu ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

/** Evita processar duas vezes o mesmo envio (clique duplo, nova tentativa). */
function dedupeKey(request: Request, eventId: string) {
  return new Request(`${new URL(request.url).origin}/__lead_dedupe/${eventId}`);
}

async function seenBefore(request: Request, eventId: string) {
  try {
    const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
    return cache ? Boolean(await cache.match(dedupeKey(request, eventId))) : false;
  } catch {
    return false;
  }
}

async function remember(request: Request, eventId: string) {
  try {
    const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
    await cache?.put(
      dedupeKey(request, eventId),
      new Response('1', { headers: { 'Cache-Control': 'max-age=86400' } }),
    );
  } catch {
    /* melhor esforço */
  }
}

function htmlPage(title: string, message: string, status = 200) {
  const page = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090b10;color:#edf0f5;font-family:system-ui,sans-serif;padding:24px}main{max-width:480px}a{color:#38bdf8}</style></head><body><main><h1>${title}</h1><p>${message}</p><p><a href="/">Voltar ao site</a></p></main></body></html>`;
  return new Response(page, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export async function onRequestPost(context: Ctx): Promise<Response> {
  const { request, env } = context;

  if (!sameOrigin(request)) return json(403, { ok: false, mensagem: 'Envio não permitido.' });

  const parsed = await readFields(request);
  if (!parsed) return json(400, { ok: false, mensagem: 'Não entendemos o envio. Tente de novo.' });
  const { fields, isForm } = parsed;

  // Robô preencheu o campo invisível: responde OK e descarta.
  if (text(fields.website)) return isForm ? htmlPage('Recebemos!', 'Obrigado.') : json(200, { ok: true });

  const problem = validate(fields);
  if (problem) {
    return isForm ? htmlPage('Faltou um detalhe', `${problem} Volte e confira o formulário.`, 422) : json(422, { ok: false, mensagem: problem });
  }

  const lead = buildLead(fields, request);

  if (await seenBefore(request, lead.event_id)) {
    return json(200, { ok: true, event_id: lead.event_id, duplicado: true });
  }

  const tasks: { nome: string; run: Promise<void> }[] = [];
  if (env.LEAD_WEBHOOK_URL) tasks.push({ nome: 'webhook', run: sendWebhook(env, lead) });
  if (env.RESEND_API_KEY) tasks.push({ nome: 'email', run: sendEmail(env, lead) });

  const results = await Promise.allSettled(tasks.map((t) => t.run));
  const entregues = tasks.filter((_, i) => results[i].status === 'fulfilled').map((t) => t.nome);
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`[lead] falha no destino ${tasks[i].nome}:`, String(r.reason));
  });

  if (tasks.length > 0 && entregues.length === 0) {
    const mensagem = 'Não conseguimos registrar agora. Seus dados continuam aqui: tente de novo ou fale pelo WhatsApp.';
    return isForm ? htmlPage('Não deu certo', mensagem, 502) : json(502, { ok: false, mensagem });
  }

  if (tasks.length === 0) {
    // Nenhum destino configurado ainda: fica no log do Cloudflare e a pessoa
    // segue pelo WhatsApp, que o site abre junto com o envio.
    console.log('[lead] sem destino configurado:', JSON.stringify(lead));
  }

  await remember(request, lead.event_id);

  // API de Conversões da Meta: só com consentimento de marketing; falha aqui
  // não derruba o lead. Roda depois da resposta.
  if (env.META_PIXEL_ID && env.META_CAPI_TOKEN && lead.consentimento_marketing) {
    context.waitUntil(
      sendMetaCapi(env, lead, fields, request).catch((err) => console.error('[lead] Meta CAPI:', String(err))),
    );
  }

  if (isForm) {
    return htmlPage('Recebemos!', 'Te chamo no WhatsApp em até 1 dia útil.');
  }
  return json(200, { ok: true, event_id: lead.event_id, destinos: entregues });
}

export async function onRequest(context: Ctx): Promise<Response> {
  if (context.request.method === 'POST') return onRequestPost(context);
  return new Response('Método não permitido', { status: 405, headers: { Allow: 'POST' } });
}
