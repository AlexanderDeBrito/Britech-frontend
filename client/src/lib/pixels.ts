/**
 * Pixels de marketing (Meta, Google Analytics 4, Google Ads).
 *
 * Regras:
 * - Só carregam com o ID configurado E depois de a pessoa aceitar os cookies.
 * - PageView em toda página (inclusive na navegação interna do site).
 * - Lead SÓ quando o servidor confirmou o envio do formulário (resposta 2xx),
 *   nunca ao abrir uma página de obrigado. O mesmo event_id vai para o
 *   servidor, que manda o Lead à API de Conversões da Meta: a Meta junta os
 *   dois e conta um só.
 * - Um mesmo event_id nunca dispara duas vezes (recarregar, voltar, clique
 *   duplo).
 */
import { TRACKING } from './tracking-config';
import { hasMarketingConsent } from './consent';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  loaded: boolean;
  version: string;
  push: unknown;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let loaded = false;
let lastPagePath = '';

function loadScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadMeta(pixelId: string) {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  loadScript('https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', pixelId);
}

function loadGoogle(firstId: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // O gtag.js espera o objeto "arguments", não um array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(firstId)}`);
  window.gtag('consent', 'default', {
    ad_storage: 'granted',
    analytics_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  });
  window.gtag('js', new Date());
  // page_view é enviado à mão a cada troca de página.
  if (TRACKING.ga4Id) window.gtag('config', TRACKING.ga4Id, { send_page_view: false });
  if (TRACKING.gadsId) window.gtag('config', TRACKING.gadsId);
}

/** Carrega os pixels se houver ID e consentimento. Pode ser chamada várias vezes. */
export function initPixels(): boolean {
  if (loaded) return true;
  if (typeof window === 'undefined' || !hasMarketingConsent()) return false;
  if (TRACKING.metaPixelId) loadMeta(TRACKING.metaPixelId);
  const googleId = TRACKING.ga4Id || TRACKING.gadsId;
  if (googleId) loadGoogle(googleId);
  loaded = true;
  return true;
}

export function trackPageView(path: string) {
  if (!initPixels() || path === lastPagePath) return;
  lastPagePath = path;
  window.fbq?.('track', 'PageView');
  if (TRACKING.ga4Id) {
    window.gtag?.('event', 'page_view', {
      page_location: location.href,
      page_path: path,
      page_title: document.title,
      send_to: TRACKING.ga4Id,
    });
  }
}

/** Clique num botão de WhatsApp. */
export function trackContact(origin: string) {
  if (!initPixels()) return;
  window.fbq?.('track', 'Contact', { content_name: origin });
  if (TRACKING.ga4Id) window.gtag?.('event', 'contact', { method: 'whatsapp', origin, send_to: TRACKING.ga4Id });
}

/** Clique em "Agendar conversa" (abre a agenda em /agendar). */
export function trackAgendar() {
  if (!initPixels()) return;
  window.fbq?.('trackCustom', 'agendar_clique', { content_name: 'site' });
  if (TRACKING.ga4Id) window.gtag?.('event', 'agendar_clique', { origin: 'site', send_to: TRACKING.ga4Id });
}

const SENT_KEY = 'bt_leads_enviados';

function alreadySent(eventId: string): boolean {
  try {
    const list = JSON.parse(localStorage.getItem(SENT_KEY) ?? '[]') as string[];
    return list.includes(eventId);
  } catch {
    return false;
  }
}

function markSent(eventId: string) {
  try {
    const list = JSON.parse(localStorage.getItem(SENT_KEY) ?? '[]') as string[];
    list.push(eventId);
    localStorage.setItem(SENT_KEY, JSON.stringify(list.slice(-20)));
  } catch {
    /* sem armazenamento: o botão desabilitado já evita o clique duplo */
  }
}

/**
 * Lead confirmado. Chamar SOMENTE depois da resposta 2xx de /api/lead.
 * Devolve false quando esse event_id já tinha sido contado.
 */
export function trackLead(eventId: string, origin: string): boolean {
  if (alreadySent(eventId)) return false;
  markSent(eventId);
  if (!initPixels()) return true;
  window.fbq?.('track', 'Lead', { content_name: origin }, { eventID: eventId });
  if (TRACKING.ga4Id) {
    window.gtag?.('event', 'generate_lead', { event_id: eventId, origin, send_to: TRACKING.ga4Id });
  }
  if (TRACKING.gadsId && TRACKING.gadsLeadLabel) {
    window.gtag?.('event', 'conversion', {
      send_to: `${TRACKING.gadsId}/${TRACKING.gadsLeadLabel}`,
      transaction_id: eventId,
    });
  }
  return true;
}
