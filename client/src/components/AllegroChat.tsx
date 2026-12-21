import { UserRound } from 'lucide-react';

/** Conversa ilustrativa do Allegro IA (não é print de atendimento real). */
export function AllegroChat() {
  const bubble = 'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed';
  return (
    <figure className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
        <span className="text-sm font-medium">WhatsApp da empresa</span>
        <span className="font-mono text-xs text-muted-foreground">Exemplo ilustrativo</span>
      </figcaption>
      <div className="flex flex-col gap-3">
        <p className={`${bubble} self-end rounded-br-md bg-muted`}>Oi, vocês fazem orçamento para instalar ar-condicionado?</p>
        <p className={`${bubble} rounded-bl-md border border-border`}>
          Oi! Fazemos, sim. Para eu passar o seu pedido certinho: é residencial ou comercial, e em qual cidade?
        </p>
        <p className={`${bubble} self-end rounded-br-md bg-muted`}>Residencial, em Blumenau. São 2 aparelhos.</p>
        <p className={`${bubble} rounded-bl-md border border-border`}>
          Anotado. O valor depende de uma visita técnica, então vou passar para o nosso time de orçamentos com o
          resumo do seu pedido.
        </p>
        <p className="mt-1 flex items-center gap-2 self-center rounded-full border border-primary/30 bg-primary-soft px-3 py-1 font-mono text-xs text-primary">
          <UserRound size={13} aria-hidden="true" />
          Passado para o time, com resumo
        </p>
      </div>
    </figure>
  );
}
