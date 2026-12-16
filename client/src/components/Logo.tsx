interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/** Marca da Britech no destaque único da paleta (sem gradiente). */
export function Logo({ size = 32, showWordmark = true, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-primary"
      >
        <path
          d="M10 6 H34 C44 6 50 12 50 21 C50 26 47 30 43 32 C48 33.5 52 38 52 44 C52 53 45 58 35 58 H10 Z"
          fill="currentColor"
        />
        <path d="M22 18 L40 18 L22 36 Z" fill="var(--background)" />
        <path d="M22 38 L38 38 L22 54 Z" fill="var(--background)" opacity="0.85" />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-foreground">Britech</span>
          <span className="mt-1 hidden text-[11px] text-muted-foreground sm:block">
            Tecnologia que ilumina soluções
          </span>
        </span>
      )}
    </div>
  );
}
