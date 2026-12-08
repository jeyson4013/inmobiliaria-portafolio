import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Spinner } from '@/components/ui/Spinner';
import type { UserRole } from '@/types/auth';
import { loginPathFor } from '@/utils/safeRedirect';
import { useAuth } from '../authContext';
import { ForbiddenMessage } from './ForbiddenMessage';

interface RequireAuthProps {
  /** Si se indica, además de la sesión exige ese rol. */
  role?: UserRole;
}

/**
 * Guard de rutas: SOLO UX. La protección real está en el servidor (403 en cada endpoint).
 * - Sin sesión → al login, recordando la ruta (solo la ruta, nunca datos personales).
 * - Con sesión pero sin el rol → mensaje 403 y NADA del contenido protegido.
 */
export function RequireAuth({ role }: RequireAuthProps) {
  const { status, user } = useAuth();
  const { pathname, search } = useLocation();

  if (status === 'loading') {
    return (
      <Container className="py-16">
        <Spinner label="Verificando tu sesión…" />
      </Container>
    );
  }
  if (!user) return <Navigate to={loginPathFor(`${pathname}${search}`)} replace />;
  if (role && user.role !== role) return <ForbiddenMessage />;
  return <Outlet />;
}
