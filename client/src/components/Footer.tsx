import { Link } from 'wouter';
import { Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppLink';
import { ADDRESS, CNPJ, CONTACT, ESCUDO_URL, ROUTES, WHATSAPP_MESSAGES } from '@/lib/contact';
import { TRACKING_ENABLED } from '@/lib/tracking-config';
import { openConsentBanner } from '@/lib/consent';

const linkClass = 'text-sm text-muted-foreground no-underline transition-colors hover:text-foreground';
const headClass = 'mb-4 font-mono text-xs text-muted-foreground/80';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href={ROUTES.home} aria-label="Britech, página inicial" className="inline-block no-underline">
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm text-muted-foreground">
              Sistemas, sites e automações com IA para pequenas e médias empresas. De Blumenau (SC) para
              todo o Brasil.
            </p>
          </div>

          <nav aria-labelledby="rodape-servicos">
            <h2 id="rodape-servicos" className={headClass}>
              Serviços
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href={ROUTES.servicos} className={linkClass}>
                  Para a sua empresa
                </Link>
              </li>
              <li>
                <Link href={ROUTES.dag} className={linkClass}>
                  Para times de tecnologia
                </Link>
              </li>
              <li>
                <Link href={ROUTES.produtoLancamentos} className={linkClass}>
                  Para escritórios contábeis
                </Link>
              </li>
              <li>
                <Link href={ROUTES.diagnostico} className={linkClass}>
                  Diagnóstico grátis
                </Link>
              </li>
            </ul>
            <h2 id="rodape-produtos" className={`${headClass} mt-8`}>
              Produtos
            </h2>
            <ul className="flex flex-col gap-3" aria-labelledby="rodape-produtos">
              <li>
                <Link href={ROUTES.produtoAllegro} className={linkClass}>
                  Allegro IA
                </Link>
              </li>
              <li>
                <Link href={ROUTES.produtoLume} className={linkClass}>
                  Lume para agências
                </Link>
              </li>
              <li>
                <a href={ESCUDO_URL} className={linkClass}>
                  Escudo IA
                </a>
              </li>
              <li>
                <Link href={ROUTES.produtoLancamentos} className={linkClass}>
                  Razão
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="rodape-empresa">
            <h2 id="rodape-empresa" className={headClass}>
              Empresa
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href={ROUTES.cases} className={linkClass}>
                  Portfólio
                </Link>
              </li>
              <li>
                <Link href={ROUTES.sobre} className={linkClass}>
                  Sobre
                </Link>
              </li>
              <li>
                <Link href={ROUTES.contato} className={linkClass}>
                  Contato
                </Link>
              </li>
              <li>
                <Link href={ROUTES.privacidade} className={linkClass}>
                  Política de Privacidade
                </Link>
              </li>
              {TRACKING_ENABLED && (
                <li>
                  <button type="button" onClick={openConsentBanner} className={linkClass}>
                    Preferências de cookies
                  </button>
                </li>
              )}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <h2 className={headClass}>Contato</h2>
            <ul className="flex flex-col gap-3">
              <li>
                <WhatsAppLink message={WHATSAPP_MESSAGES.geral} className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <WhatsAppIcon size={15} className="text-whatsapp" />
                  {CONTACT.phoneDisplay}
                </WhatsAppLink>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`inline-flex items-center gap-2 break-all ${linkClass}`}>
                  <Mail size={15} aria-hidden="true" className="shrink-0" />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <Instagram size={15} aria-hidden="true" />
                  {CONTACT.instagramHandle}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
                <address className="not-italic">
                  {ADDRESS.street}, {ADDRESS.district}
                  <br />
                  {ADDRESS.city}/{ADDRESS.region}, CEP {ADDRESS.postalCode}
                  <br />
                  Atendimento em todo o Brasil
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Britech Soluções{CNPJ ? ` · CNPJ ${CNPJ}` : ''}
          </p>
          <p className="font-mono text-xs">IA que segue regra, não inventa e chama o time quando precisa.</p>
        </div>
      </div>
    </footer>
  );
}
