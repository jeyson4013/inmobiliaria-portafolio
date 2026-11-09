import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { WhatsAppButton } from '@/features/leads/components/WhatsAppButton';
import { cn } from '@/utils/cn';
import { Container } from '../ui/Container';
import { Logo } from './Logo';
import { MAIN_NAV } from './navigation';

/** Un enlace está activo si coincide ruta + parámetro de operación. */
function useIsActive() {
  const { pathname, search } = useLocation();
  return (to: string) => {
    const [path, query = ''] = to.split('?');
    return pathname === path && new URLSearchParams(search).toString() === query;
  };
}

export function Header() {
  const [open, setOpen] = useState(false);
  const isActive = useIsActive();

  const linkClass = (to: string) =>
    cn(
      'rounded-full px-3 py-2 font-bold transition-colors hover:bg-montana-100',
      isActive(to) ? 'bg-montana-100 text-bosque' : 'text-tierra',
    );

  return (
    <header className="sticky top-0 z-30 border-b border-linea bg-white/95 backdrop-blur">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass(item.to)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <WhatsAppButton label="WhatsApp" />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-bosque hover:bg-montana-100 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Principal móvil"
          className="border-t border-linea lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-3">
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={cn(linkClass(item.to), 'rounded-lg py-3 text-lg')}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
