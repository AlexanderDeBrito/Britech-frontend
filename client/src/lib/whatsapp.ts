/**
 * Links de WhatsApp com mensagem pronta e um código curto de origem no fim,
 * montado a partir da campanha (UTM) e da página. Assim, quem atende sabe de
 * onde a pessoa veio mesmo quando ela não preenche o formulário.
 *
 * Exemplo de código: "M-blackfriday-home" (Meta, campanha blackfriday, home).
 *   G   = Google Ads (gclid)           M   = Meta (fbclid ou utm_source meta/facebook/instagram)
 *   ORG = busca orgânica (Google/Bing) REF = outro site
 *   DIR = acesso direto                outras = as 6 primeiras letras do utm_source
 */
import { readAttribution, type Touch } from './attribution';
import { trackContact } from './pixels';
import { WHATSAPP_NUMBER } from './contact';

const SEARCH_ENGINES = /(^|\.)(google|bing|duckduckgo|yahoo|ecosia)\./i;
const META_SOURCES = /^(meta|facebook|fb|instagram|ig)$/i;

function slug(value: string, max: number) {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, max);
}

function sourceCode(touch?: Touch): string {
  if (!touch) return 'DIR';
  const p = touch.params;
  if (p.gclid) return 'G';
  if (p.fbclid || (p.utm_source && META_SOURCES.test(p.utm_source))) return 'M';
  if (p.utm_source) return slug(p.utm_source, 6).toUpperCase() || 'UTM';
  if (touch.referrer) {
    try {
      return SEARCH_ENGINES.test(new URL(touch.referrer).hostname) ? 'ORG' : 'REF';
    } catch {
      return 'REF';
    }
  }
  return 'DIR';
}

/** Página atual em poucas letras: "home", "diagnostico", "cases"… */
function pageCode(path: string): string {
  const first = path.split('/').filter(Boolean)[0];
  return first ? slug(first, 12) : 'home';
}

export function originCode(path: string = typeof location !== 'undefined' ? location.pathname : '/'): string {
  const attr = readAttribution();
  const touch = attr.last ?? attr.first;
  const campaign = touch?.params.utm_campaign ?? touch?.params.campaign_id ?? '';
  return [sourceCode(touch), campaign ? slug(campaign, 20) : '', pageCode(path)].filter(Boolean).join('-');
}

export function whatsappHref(message: string, code?: string): string {
  const text = code ? `${message}\n\n(código: ${code})` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Clique num link de WhatsApp: atualiza o código de origem e registra o evento Contact. */
export function handleWhatsappClick(event: { currentTarget: HTMLAnchorElement }, message: string) {
  const code = originCode();
  event.currentTarget.href = whatsappHref(message, code);
  trackContact(code);
}
