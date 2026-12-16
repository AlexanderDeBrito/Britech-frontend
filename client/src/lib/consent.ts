/**
 * Consentimento de cookies de marketing (LGPD). Pixels da Meta, Google
 * Analytics e Google Ads só carregam depois de "Aceitar". A escolha fica
 * guardada no navegador por 12 meses e pode ser mudada pelo link
 * "Preferências de cookies" no rodapé.
 */
import { TRACKING_ENABLED } from './tracking-config';

export type ConsentChoice = 'granted' | 'denied';

interface StoredConsent {
  marketing: ConsentChoice;
  ts: number;
}

const KEY = 'bt_consent';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const listeners = new Set<() => void>();
const OPEN_EVENT = 'bt:open-consent';

export function readConsent(): ConsentChoice | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (Date.now() - parsed.ts > MAX_AGE_MS) return undefined;
    return parsed.marketing === 'granted' ? 'granted' : 'denied';
  } catch {
    return undefined;
  }
}

export function hasMarketingConsent(): boolean {
  return TRACKING_ENABLED && readConsent() === 'granted';
}

export function setConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ marketing: choice, ts: Date.now() } satisfies StoredConsent));
  } catch {
    /* sem armazenamento: vale só nesta visita */
  }
  listeners.forEach((fn) => fn());
}

export function onConsentChange(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Reabre o aviso de cookies (link do rodapé). */
export function openConsentBanner() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentBanner(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}
