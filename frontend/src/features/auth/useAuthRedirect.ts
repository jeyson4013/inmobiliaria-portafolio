import { useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { User } from '@/types/auth';
import { getSafeRedirect, RETURN_PARAM } from '@/utils/safeRedirect';

/** Inicio por rol cuando no hay `?volver=`: el admin a su panel, el cliente a su cuenta. */
export function homeFor(user: User): string {
  return user.role === 'admin' ? '/admin' : '/mi-cuenta';
}

/** A dónde ir tras ingresar o registrarse. `?volver=` se valida (solo rutas internas). */
export function useAuthRedirect() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const requested = params.get(RETURN_PARAM);

  const target = useCallback(
    (user: User) => getSafeRedirect(requested, homeFor(user)),
    [requested],
  );
  const go = useCallback(
    (user: User) => navigate(target(user), { replace: true }),
    [navigate, target],
  );
  return { target, go, requested };
}
