import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { Logo } from './Logo';
import { AgendarCta } from './AgendarCta';
import { DiagnosticoCta } from './DiagnosticoCta';
import { buttonClass } from './Button';
import { ROUTES } from '@/lib/contact';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Serviços', href: ROUTES.servicos, also: [ROUTES.dag, ROUTES.produtos, ROUTES.produtoAllegro, ROUTES.produtoLume, ROUTES.produtoLancamentos] },
  { label: 'Portfólio', href: ROUTES.cases, also: [] as string[] },
  { label: 'Sobre', href: ROUTES.sobre, also: [] as string[] },
  { label: 'Contato', href: ROUTES.contato, also: [] as string[] },
];

const norm = (p: string) => p.replace(/\/+$/, '') || '/';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const isActive = (href: string, also: string[]) => {
    const here = norm(location);
    return [href, ...also].some((h) => {
      const target = norm(h);
      return here === target || here.startsWith(`${target}/`);
    });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled || isOpen
          ? 'border-border bg-background/90 backdrop-blur-md'
          : 'border-transparent bg-background/0',
      )}
    >
      <nav aria-label="Navegação principal" className="container flex h-16 items-center justify-between gap-4">
        <Link href={ROUTES.home} aria-label="Britech, página inicial" className="no-underline">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = isActive(item.href, item.also);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-sm no-underline transition-colors',
                    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <DiagnosticoCta className={buttonClass('secondary', 'sm', 'hidden lg:inline-flex lg:h-10 lg:px-5')}>
            Diagnóstico grátis
          </DiagnosticoCta>
          <AgendarCta className={buttonClass('primary', 'sm', 'sm:h-10 sm:px-5')} />
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="-mr-2 rounded-full p-2 text-foreground transition-colors hover:bg-accent md:hidden"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            id="menu-mobile"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <ul className="container flex flex-col py-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href, item.also) ? 'page' : undefined}
                    className="block border-b border-border py-3.5 font-display text-lg text-foreground no-underline last:border-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
