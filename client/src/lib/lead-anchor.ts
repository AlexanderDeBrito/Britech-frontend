/** Id do formulário principal quando ele está no topo da página. */
export const LEAD_FORM_ID = 'diagnostico-form';

/**
 * Se a página atual tem o formulário no topo, rola até ele e põe o cursor no
 * primeiro campo. Devolve false quando não há formulário (aí o link segue
 * para /diagnostico/).
 */
export function scrollToLeadForm(): boolean {
  const box = document.getElementById(LEAD_FORM_ID);
  if (!box) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  const first = box.querySelector<HTMLInputElement>('input:not([type=hidden]):not([tabindex="-1"])');
  window.setTimeout(() => first?.focus({ preventScroll: true }), reduce ? 0 : 450);
  return true;
}
