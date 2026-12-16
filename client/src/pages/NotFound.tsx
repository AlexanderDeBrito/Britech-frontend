import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/Button';
import { DiagnosticoCta } from '@/components/DiagnosticoCta';
import { buttonClass } from '@/components/Button';
import { ROUTES } from '@/lib/contact';

export default function NotFound() {
  return (
    <section aria-labelledby="pagina-titulo" className="container flex min-h-[60vh] flex-col justify-center py-24">
      <p className="mb-4 font-mono text-sm text-primary">Erro 404</p>
      <h1 id="pagina-titulo" className="mb-5 max-w-[18ch]">
        Esta página não existe ou mudou de lugar
      </h1>
      <p className="mb-10 max-w-xl text-lead text-muted-foreground">
        Confira o endereço ou siga por um dos caminhos abaixo.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={ROUTES.home} size="lg">
          Ir para o início
          <ArrowRight size={18} aria-hidden="true" />
        </ButtonLink>
        <DiagnosticoCta className={buttonClass('secondary', 'lg')} />
      </div>
    </section>
  );
}
