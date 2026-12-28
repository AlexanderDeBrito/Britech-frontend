/**
 * GET /agendar — leva para a página de agendamento e registra o clique.
 *
 * Roda como Cloudflare Pages Function. Variáveis (todas opcionais):
 *
 *   DOODLE_BOOKING_URL        página de agendamento (https). Trocar de
 *                             ferramenta de agenda é trocar só esta variável
 *   AGENDAR_REGISTRO_URL      + AGENDAR_REGISTRO_SECRET: endereço que recebe o
 *                             clique em JSON, assinado em X-Britech-Signature
 *                             (HMAC-SHA256). Sem as duas, nada é enviado
 *
 * Só GET conta como clique. HEAD responde o mesmo 302 sem registrar nada, para
 * curl -I e robôs de verificação não inflarem a medição.
 *
 * Nunca é redirect aberto: nada da query entra no destino. E o registro não
 * leva dado pessoal: só quando, origem (lista fechada) e user-agent. Não
 * acrescente aqui IP, query, referer nem cookies.
 */
import { hmacHex } from './api/lead.ts';

interface Env {
  DOODLE_BOOKING_URL?: string;
  AGENDAR_REGISTRO_URL?: string;
  AGENDAR_REGISTRO_SECRET?: string;
}

interface Ctx {
  request: Request;
  env: Env;
  waitUntil(promise: Promise<unknown>): void;
}

const DESTINO_PADRAO = 'https://doodle.com/booking-page/public/alexander-brito-3vz8/meeting-with-alexander';
const ORIGENS = ['site', 'ana', 'template'];
const REGISTRO_TIMEOUT_MS = 2_000;

function destino(env: Env): string {
  if (!env.DOODLE_BOOKING_URL) return DESTINO_PADRAO;
  try {
    const url = new URL(env.DOODLE_BOOKING_URL);
    if (url.protocol === 'https:') return url.href;
  } catch {
    /* endereço inválido: cai no padrão */
  }
  console.error(JSON.stringify({ evento: 'agendar_destino_invalido' }));
  return DESTINO_PADRAO;
}

const falhou = (motivo: string) => console.error(JSON.stringify({ evento: 'agendar_registro_falhou', motivo }));

async function registrar(url: string, secret: string, clique: { quando: string; origem: string; userAgent: string }) {
  try {
    const body = JSON.stringify(clique);
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Britech-Signature': `sha256=${await hmacHex(secret, body)}`,
      },
      body,
      signal: AbortSignal.timeout(REGISTRO_TIMEOUT_MS),
    });
    if (!res.ok) falhou(`HTTP ${res.status}`);
  } catch (err) {
    // Só o tipo do erro: a mensagem pode trazer o endereço configurado.
    falhou(err instanceof Error ? err.name : 'erro');
  }
}

export async function onRequest(context: Ctx): Promise<Response> {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Método não permitido', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const resposta = new Response(null, {
    status: 302,
    headers: { Location: destino(env), 'Cache-Control': 'no-store' },
  });
  if (request.method === 'HEAD') return resposta;

  const pedida = new URL(request.url).searchParams.get('origem') ?? '';
  const clique = {
    quando: new Date().toISOString(),
    origem: ORIGENS.includes(pedida) ? pedida : 'outro',
    userAgent: (request.headers.get('User-Agent') ?? '').slice(0, 200),
  };
  console.log(JSON.stringify({ evento: 'agendar_clique', ...clique }));

  if (env.AGENDAR_REGISTRO_URL && env.AGENDAR_REGISTRO_SECRET) {
    context.waitUntil(registrar(env.AGENDAR_REGISTRO_URL, env.AGENDAR_REGISTRO_SECRET, clique));
  }

  return resposta;
}
