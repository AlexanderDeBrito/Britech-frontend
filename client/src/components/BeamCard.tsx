import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';

const BeamOverlay = lazy(() => import('./BeamOverlay'));

/**
 * Cartão com a borda animada (destaque do topo da home). O cartão em si vem
 * pronto no HTML; a borda animada carrega depois, quando o navegador está
 * livre, e não aparece para quem pede menos movimento ou economia de dados.
 */
export function BeamCard({ children, className }: { children: ReactNode; className?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const start = () => setShow(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`relative rounded-2xl ${className ?? ''}`}>
      {children}
      {show && (
        <Suspense fallback={null}>
          <BeamOverlay />
        </Suspense>
      )}
    </div>
  );
}
