import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'wouter';
import { ROUTES } from '@/lib/contact';
import { scrollToLeadForm } from '@/lib/lead-anchor';

/**
 * Botão "Agendar diagnóstico grátis": na página que já tem o formulário no
 * topo, rola até ele; nas outras, abre /diagnostico/ (1 clique até o contato).
 */
export function DiagnosticoCta({
  className,
  children = 'Agendar diagnóstico grátis',
  onNavigate,
}: {
  className?: string;
  children?: ReactNode;
  onNavigate?: () => void;
}) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (scrollToLeadForm()) e.preventDefault();
  };
  return (
    <Link href={ROUTES.diagnostico} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
