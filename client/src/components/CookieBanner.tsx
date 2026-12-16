import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Button } from './Button';
import { ROUTES } from '@/lib/contact';
import { TRACKING_ENABLED } from '@/lib/tracking-config';
import { onOpenConsentBanner, readConsent, setConsent } from '@/lib/consent';
import { trackPageView } from '@/lib/pixels';

/**
 * Aviso de cookies (LGPD). Só existe quando algum pixel de marketing está
 * configurado; sem IDs não há cookie de marketing para pedir.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!TRACKING_ENABLED) return;
    if (readConsent() === undefined) setOpen(true);
    return onOpenConsentBanner(() => setOpen(true));
  }, []);

  if (!TRACKING_ENABLED || !open) return null;

  const choose = (choice: 'granted' | 'denied') => {
    setConsent(choice);
    setOpen(false);
    if (choice === 'granted') trackPageView(location.pathname);
    else if (window.fbq || window.gtag) location.reload(); // tira pixels já carregados
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookies-titulo"
      className="fixed inset-x-3 bottom-[5.5rem] z-50 rounded-xl border border-border-strong bg-card p-5 shadow-2xl shadow-black/50 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md"
    >
      <h2 id="cookies-titulo" className="mb-2 font-display text-base font-semibold">
        Cookies de marketing
      </h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Usamos cookies da Meta e do Google para medir nossos anúncios. Eles só são ativados se você
        aceitar. Os cookies necessários para o site funcionar continuam ativos.{' '}
        <Link href={ROUTES.privacidade} className="link">
          Saiba mais
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => choose('granted')}>
          Aceitar
        </Button>
        <Button size="sm" variant="secondary" onClick={() => choose('denied')}>
          Recusar
        </Button>
      </div>
    </div>
  );
}
