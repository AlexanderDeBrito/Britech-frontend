import type { ProductShot as Shot } from '@/lib/products';
import { RAZAO_SHOT_CAPTION } from '@/lib/products';

/**
 * Captura do protótipo numa moldura de janela de navegador, no estilo do site.
 * WebP em dois tamanhos (srcset), lazy por padrão e com dimensões fixas para não causar CLS.
 */
export function ProductShot({
  shot,
  eager = false,
  caption = RAZAO_SHOT_CAPTION,
  sizes = '(min-width: 1280px) 1100px, 100vw',
  className = '',
}: {
  shot: Shot;
  eager?: boolean;
  caption?: string | null;
  sizes?: string;
  className?: string;
}) {
  const base = `/images/produtos/${shot.file}`;
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-card">
        <div className="flex h-8 items-center gap-1.5 border-b border-border px-3" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </div>
        <img
          src={`${base}-960.webp`}
          srcSet={`${base}-960.webp 960w, ${base}-1600.webp 1600w`}
          sizes={sizes}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="block h-auto w-full bg-white"
        />
      </div>
      {caption && <figcaption className="mt-3 text-center font-mono text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
