/**
 * Origem do visitante (atribuição). Toda página lê os parâmetros de campanha
 * da URL e guarda por 90 dias, no navegador (localStorage) e num cookie
 * próprio do site, separando o PRIMEIRO contato do ÚLTIMO.
 *
 * Isto não é pixel de marketing: fica só no aparelho da pessoa e segue junto
 * com o formulário, para sabermos de onde veio o contato. Está descrito na
 * Política de Privacidade.
 */

export const ATTR_KEYS = [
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
] as const;

export type AttrKey = (typeof ATTR_KEYS)[number];
export type AttrParams = Partial<Record<AttrKey, string>>;

export interface Touch {
  params: AttrParams;
  /** Página em que a pessoa chegou nesse contato (caminho + busca). */
  landing_page: string;
  /** Site de onde veio (vazio quando digitou o endereço ou veio de app). */
  referrer: string;
  /** Momento do contato, em milissegundos. */
  ts: number;
}

export interface Attribution {
  first?: Touch;
  last?: Touch;
}

const STORAGE_KEY = 'bt_attr';
const COOKIE_NAME = 'bt_attr';
const MAX_AGE_DAYS = 90;
const MAX_AGE_MS = MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
const MAX_VALUE_LENGTH = 200;

const isBrowser = () => typeof window !== 'undefined';

function clean(value: string | null): string | undefined {
  if (!value) return undefined;
  const v = value.trim().slice(0, MAX_VALUE_LENGTH);
  return v || undefined;
}

function readCookie(name: string): string | undefined {
  const match = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : undefined;
}

function writeCookie(name: string, value: string, maxAgeSeconds: number) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${secure}`;
}

function isFresh(touch: Touch | undefined, now: number): touch is Touch {
  return !!touch && typeof touch.ts === 'number' && now - touch.ts < MAX_AGE_MS;
}

/** Lê o que está guardado (localStorage primeiro, cookie como reserva). */
export function readAttribution(): Attribution {
  if (!isBrowser()) return {};
  const now = Date.now();
  let raw: string | undefined | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = undefined;
  }
  if (!raw) raw = readCookie(COOKIE_NAME);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Attribution;
    return {
      first: isFresh(parsed.first, now) ? parsed.first : undefined,
      last: isFresh(parsed.last, now) ? parsed.last : undefined,
    };
  } catch {
    return {};
  }
}

function save(attr: Attribution) {
  const value = JSON.stringify(attr);
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* modo privado ou armazenamento cheio: o cookie segura */
  }
  // O cookie vence 90 dias depois do último contato registrado.
  writeCookie(COOKIE_NAME, value, MAX_AGE_DAYS * 24 * 60 * 60);
}

function externalReferrer(): string {
  const ref = document.referrer;
  if (!ref) return '';
  try {
    return new URL(ref).host === location.host ? '' : ref.slice(0, 500);
  } catch {
    return '';
  }
}

/**
 * Chamada a cada página vista. Registra um novo contato quando a URL traz
 * parâmetros de campanha ou quando a pessoa chega de outro site. Na primeira
 * visita, registra o contato mesmo sem nada (acesso direto).
 */
export function captureAttribution(): Attribution {
  if (!isBrowser()) return {};
  const url = new URL(location.href);
  const params: AttrParams = {};
  for (const key of ATTR_KEYS) {
    const v = clean(url.searchParams.get(key));
    if (v) params[key] = v;
  }
  const hasParams = Object.keys(params).length > 0;
  const referrer = externalReferrer();
  const current = readAttribution();

  if (!hasParams && !referrer && current.first) return current;

  const touch: Touch = {
    params,
    landing_page: (url.pathname + url.search).slice(0, 500),
    referrer,
    ts: Date.now(),
  };
  const next: Attribution = {
    first: current.first ?? touch,
    last: hasParams || referrer || !current.last ? touch : current.last,
  };
  save(next);
  return next;
}

/**
 * Identificador de clique da Meta no formato que a API de Conversões espera
 * (fb.1.<quando>.<fbclid>). Usa o cookie _fbc do pixel se existir.
 */
export function fbcValue(attr: Attribution = readAttribution()): string | undefined {
  const cookie = readCookie('_fbc');
  if (cookie) return cookie;
  const touch = attr.last?.params.fbclid ? attr.last : attr.first?.params.fbclid ? attr.first : undefined;
  return touch ? `fb.1.${touch.ts}.${touch.params.fbclid}` : undefined;
}

export function fbpValue(): string | undefined {
  return isBrowser() ? readCookie('_fbp') : undefined;
}

/**
 * Campos que seguem escondidos com o formulário. Os utm_* soltos são do
 * último contato (o que trouxe a pessoa agora); first_* e last_* trazem o
 * histórico completo.
 */
export function attributionFields(attr: Attribution = readAttribution()): Record<string, string> {
  const out: Record<string, string> = {};
  const add = (prefix: string, touch?: Touch) => {
    for (const key of ATTR_KEYS) out[`${prefix}${key}`] = touch?.params[key] ?? '';
    out[`${prefix}landing_page`] = touch?.landing_page ?? '';
    out[`${prefix}referrer`] = touch?.referrer ?? '';
    out[`${prefix}ts`] = touch ? new Date(touch.ts).toISOString() : '';
  };
  add('', attr.last ?? attr.first);
  add('first_', attr.first);
  add('last_', attr.last);
  return out;
}
