import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { captureAttribution } from '@/lib/attribution';
import { trackPageView } from '@/lib/pixels';
import { onConsentChange } from '@/lib/consent';

/**
 * Efeitos que valem para o site inteiro, a cada troca de página:
 * - volta ao topo;
 * - grava a origem do visitante (UTM, gclid, fbclid…);
 * - PageView nos pixels (só se houver consentimento);
 * - liga as seções que aparecem ao rolar (classe .reveal).
 */
export function SiteEffects() {
  const [location] = useLocation();

  useEffect(() => {
    if (!location.includes('#')) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    captureAttribution();
    trackPageView(location);
  }, [location]);

  useEffect(() => onConsentChange(() => trackPageView(location)), [location]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('reveal-ready');
    if (!root.classList.contains('js') || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    // Espera o React pintar a nova página.
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [location]);

  return null;
}
