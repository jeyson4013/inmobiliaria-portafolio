import type { User } from '@/types/auth';

/** Enlaces de cuenta según el rol (solo navegación: el servidor valida el acceso). */
export function accountLinksFor(user: User) {
  return user.role === 'admin'
    ? [
        { to: '/admin', label: 'Panel de administración' },
        { to: '/mi-cuenta', label: 'Mi cuenta' },
      ]
    : [{ to: '/mi-cuenta', label: 'Mi cuenta' }];
}
