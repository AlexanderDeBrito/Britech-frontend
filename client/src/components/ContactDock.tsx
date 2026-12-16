import { useEffect, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { useLocation } from 'wouter';
import { DiagnosticoCta } from './DiagnosticoCta';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppLink';
import { buttonClass } from './Button';
import { WHATSAPP_MESSAGES } from '@/lib/contact';
import { cn } from '@/lib/utils';

/** Mensagem pronta conforme a seção do site em que a pessoa está. */
function messageFor(path: string) {
  if (path.startsWith('/produtos/assistente-de-lancamentos')) return WHATSAPP_MESSAGES.lancamentosTeste;
  if (path.startsWith('/dag')) return WHATSAPP_MESSAGES.times;
  return WHATSAPP_MESSAGES.diagnostico;
}

/**
 * Contato sempre à mão:
 * - celular: barra fixa embaixo com "Diagnóstico grátis" e "WhatsApp", que
 *   some enquanto a pessoa digita (o teclado ocupa a tela);
 * - computador: botão flutuante de WhatsApp no canto.
 */
export function ContactDock() {
  const [location] = useLocation();
  const [typing, setTyping] = useState(false);
  const message = messageFor(location);

  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = () => setTyping(false);
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => {
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur-md transition-transform duration-200 md:hidden',
          'pb-[max(0.75rem,env(safe-area-inset-bottom))]',
          typing && 'translate-y-full',
        )}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <DiagnosticoCta className={buttonClass('primary', 'md', 'w-full px-3')}>
            <CalendarCheck size={17} aria-hidden="true" />
            Diagnóstico grátis
          </DiagnosticoCta>
          <WhatsAppLink message={message} className={buttonClass('secondary', 'md', 'w-full px-3')}>
            <WhatsAppIcon size={17} className="text-whatsapp" />
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>

      <WhatsAppLink
        message={message}
        aria-label="Conversar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-12 items-center gap-2.5 rounded-full border border-border-strong bg-card pl-4 pr-5 text-sm font-medium text-foreground no-underline shadow-lg shadow-black/40 transition-colors hover:border-foreground/25 hover:bg-accent md:inline-flex"
      >
        <WhatsAppIcon size={20} className="text-whatsapp" />
        WhatsApp
      </WhatsAppLink>
    </>
  );
}
