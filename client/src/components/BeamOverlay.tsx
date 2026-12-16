import { BorderBeamCard } from './ui/border-beam-card';

/**
 * Só a borda animada do Cult UI (BorderBeamCard), por cima de um cartão que já
 * existe. Fica num arquivo à parte para ser carregada depois da página.
 */
export default function BeamOverlay() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [&>div]:h-full">
      <BorderBeamCard className="h-full" cardClassName="h-full border-0 bg-transparent shadow-none">
        <span />
      </BorderBeamCard>
    </div>
  );
}
