import { ClipboardList, LayoutDashboard } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { cn } from '@/utils/cn';

const ADMIN_NAV = [
  { to: '/admin', label: 'Inicio', icon: LayoutDashboard, end: true },
  { to: '/admin/bitacora', label: 'Bitácora', icon: ClipboardList, end: false },
] as const;

/**
 * Área de administración (solo rol admin; el guard es UX, el servidor responde 403).
 * Menú: fila desplazable en el celular, barra lateral en escritorio.
 */
export function AdminLayout() {
  // Sin PageMeta aquí: cada página hija define su título con noindex (evita dos <title>).
  return (
    <>
      <Container className="grid gap-6 py-6 sm:py-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
        <nav aria-label="Administración" className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          <ul className="flex gap-2 lg:flex-col">
            {ADMIN_NAV.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 rounded-full px-4 py-2.5 font-bold whitespace-nowrap transition-colors lg:rounded-lg',
                      isActive ? 'bg-bosque text-white' : 'text-tierra hover:bg-montana-100',
                    )
                  }
                >
                  <Icon aria-hidden="true" className="size-5" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </Container>
    </>
  );
}
