import { Linkedin, Mail, MapPin } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { AgendarAlternativa } from '@/components/AgendarCta';
import { LeadForm } from '@/components/LeadForm';
import { ContactBlock } from '@/components/Section';
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppLink';
import { CONTACT, WHATSAPP_MESSAGES } from '@/lib/contact';
import { LEAD_FORM_ID } from '@/lib/lead-anchor';

const rowClass =
  'flex items-center gap-4 border-b border-border py-5 text-foreground no-underline transition-colors hover:text-primary';

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Fale com a Britech"
        description="Conte o que você precisa. Para empresas, o primeiro passo é o diagnóstico grátis. Respondemos em até 1 dia útil."
        actions="none"
        aside={
          <div id={LEAD_FORM_ID} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="mb-1.5 text-h3">Envie sua mensagem</h2>
            <p className="mb-6 text-sm text-muted-foreground">A resposta chega no seu WhatsApp.</p>
            <LeadForm formName="contato-topo" usePresets submitText="Enviar e agendar diagnóstico grátis" />
            <AgendarAlternativa />
          </div>
        }
      >
        <h2 className="sr-only">Outros canais</h2>
        <ul className="mt-10 max-w-md border-t border-border">
          <li>
            <WhatsAppLink message={WHATSAPP_MESSAGES.geral} className={rowClass}>
              <WhatsAppIcon size={20} className="text-whatsapp" />
              <span>
                <span className="block text-sm text-muted-foreground">WhatsApp</span>
                {CONTACT.phoneDisplay}
              </span>
            </WhatsAppLink>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className={rowClass}>
              <Mail size={20} aria-hidden="true" className="text-muted-foreground" />
              <span className="break-all">
                <span className="block text-sm text-muted-foreground">E-mail</span>
                {CONTACT.email}
              </span>
            </a>
          </li>
          <li>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={rowClass}>
              <Linkedin size={20} aria-hidden="true" className="text-muted-foreground" />
              <span>
                <span className="block text-sm text-muted-foreground">LinkedIn</span>
                Britech Soluções
              </span>
            </a>
          </li>
          <li className="flex items-center gap-4 py-5">
            <MapPin size={20} aria-hidden="true" className="text-muted-foreground" />
            <span>
              <span className="block text-sm text-muted-foreground">Onde estamos</span>
              Blumenau, SC · atendimento em todo o Brasil
            </span>
          </li>
        </ul>
      </PageHero>

      <ContactBlock
        variant="compact"
        title="Ainda com dúvida?"
        text="Chame no WhatsApp. Quem responde é quem vai cuidar do seu projeto."
        whatsappMessage={WHATSAPP_MESSAGES.geral}
      />
    </>
  );
}
