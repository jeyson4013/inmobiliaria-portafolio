import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginPathFor } from '@/utils/safeRedirect';
import { accountLinksFor } from '../accountLinks';
import { useAuth } from '../authContext';

interface MobileAccountLinksProps {
  /** Cierra el menú móvil al navegar. */
  onNavigate: () => void;
  linkClassName: string;
}

/** Sección "Cuenta" del menú móvil (< 1024 px). */
export function MobileAccountLinks({ onNavigate, linkClassName }: MobileAccountLinksProps) {
  const { status, user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  if (status === 'loading') return null;

  const links = user
    ? accountLinksFor(user)
    : [
        { to: loginPathFor(`${pathname}${search}`), label: 'Ingresar' },
        { to: '/registro', label: 'Crear cuenta' },
      ];

  return (
    <div className="mt-2 flex flex-col gap-1 border-t border-linea pt-3">
      {user && <p className="truncate px-3 pb-1 text-sm text-tierra">{user.email}</p>}
      {links.map((link) => (
        <Link key={link.label} to={link.to} className={linkClassName} onClick={onNavigate}>
          {link.label}
        </Link>
      ))}
      {user && (
        <button
          type="button"
          className="rounded-lg px-3 py-3 text-left text-lg font-bold text-ladrillo transition-colors hover:bg-ladrillo/10"
          onClick={async () => {
            onNavigate();
            await logout();
            navigate('/', { replace: true });
          }}
        >
          Cerrar sesión
        </button>
      )}
    </div>
  );
}
