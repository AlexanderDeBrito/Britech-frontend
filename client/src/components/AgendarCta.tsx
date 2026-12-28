import { AGENDAR_URL } from '@/lib/contact';
import { trackAgendar } from '@/lib/pixels';

/**
 * "Agendar conversa": abre a agenda. Âncora comum, e não Link do roteador,
 * porque /agendar é uma função do Cloudflare.
 */
export function AgendarCta({ className }: { className?: string }) {
  return (
    <a href={AGENDAR_URL} className={className} onClick={trackAgendar}>
      Agendar conversa
    </a>
  );
}

/** Caminho alternativo, embaixo do formulário, para quem já quer falar. */
export function AgendarAlternativa() {
  return (
    <p className="mt-6 text-center text-sm text-muted-foreground">
      Prefere já escolher um horário? <AgendarCta className="link" />
    </p>
  );
}
