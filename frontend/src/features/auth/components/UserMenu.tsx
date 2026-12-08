import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, CircleUserRound } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/Button';
import { loginPathFor } from '@/utils/safeRedirect';
import { accountLinksFor } from '../accountLinks';
import { useAuth } from '../authContext';

/** Escritorio: botón "Ingresar" o menú desplegable con la cuenta (patrón disclosure accesible). */
export function UserMenu() {
  const { status, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (
        e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  if (status === 'loading') return null;
  if (!user) {
    const onAuthPage = pathname === '/ingresar' || pathname === '/registro';
    return (
      <ButtonLink
        to={onAuthPage ? '/ingresar' : loginPathFor(`${pathname}${search}`)}
        variant="ghost"
      >
        Ingresar
      </ButtonLink>
    );
  }

  const firstName = user.fullName.split(' ')[0] ?? user.fullName;
  const onLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Cuenta de ${firstName}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 items-center gap-1.5 rounded-full px-2.5 font-bold text-bosque hover:bg-montana-100"
      >
        <CircleUserRound aria-hidden="true" className="size-6" />
        {/* Entre 1024 y 1279 px solo el ícono: el menú principal necesita el espacio. */}
        <span aria-hidden="true" className="hidden max-w-32 truncate xl:inline">
          {firstName}
        </span>
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      {open && (
        <div
          id={menuId}
          className="absolute right-0 z-40 mt-2 w-64 rounded-2xl bg-white p-2 shadow-lg ring-1 ring-linea"
        >
          <p className="truncate px-3 py-2 text-sm text-tierra">{user.email}</p>
          <ul>
            {accountLinksFor(user).map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 font-bold hover:bg-montana-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onLogout}
                className="w-full rounded-lg px-3 py-2.5 text-left font-bold text-ladrillo hover:bg-ladrillo/10"
              >
                Cerrar sesión
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
