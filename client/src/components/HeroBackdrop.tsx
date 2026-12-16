import { lazy, Suspense, useEffect, useState } from 'react';

const HeroShader = lazy(() => import('./HeroShader'));

/** Imagem parada usada no celular, sem WebGL ou com "reduzir movimento". */
export const HERO_STILL = '/images/hero-gradiente.webp';

function podeAnimar() {
  if (typeof window === 'undefined') return false;
  if (!window.matchMedia('(min-width: 768px)').matches) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 0) < 4) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  try {
    const c = document.createElement('canvas');
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return false;
  } catch {
    return false;
  }
  return true;
}

/**
 * Fundo do topo da home: imagem parada do gradiente + grade fina. Em
 * aparelhos que aguentam, a versão animada entra por cima depois que a
 * pessoa mexe o mouse, rola ou digita.
 */
export function HeroBackdrop() {
  const [animar, setAnimar] = useState(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    if (!podeAnimar()) return;
    let cancel = () => {};
    const start = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) {
        const id = w.requestIdleCallback(() => setAnimar(true), { timeout: 3000 });
        cancel = () => window.cancelIdleCallback?.(id);
      } else {
        const id = window.setTimeout(() => setAnimar(true), 1500);
        cancel = () => window.clearTimeout(id);
      }
    };
    // só depois do primeiro movimento da pessoa: não pesa no carregamento
    const eventos = ['pointermove', 'scroll', 'keydown', 'touchstart'] as const;
    const onFirst = () => {
      eventos.forEach((e) => window.removeEventListener(e, onFirst));
      start();
    };
    eventos.forEach((e) => window.addEventListener(e, onFirst, { once: true, passive: true }));
    return () => {
      eventos.forEach((e) => window.removeEventListener(e, onFirst));
      cancel();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${HERO_STILL})` }}
      />
      {animar && (
        <div className={`absolute inset-0 opacity-0 transition-opacity duration-1000 ${pronto ? 'opacity-70' : ''}`}>
          <Suspense fallback={null}>
            <HeroShader onReady={() => setPronto(true)} />
          </Suspense>
        </div>
      )}
      {/* escurece embaixo e à esquerda para o texto ficar legível */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--background)_15%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--background))]" />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)',
        }}
      />
    </div>
  );
}
