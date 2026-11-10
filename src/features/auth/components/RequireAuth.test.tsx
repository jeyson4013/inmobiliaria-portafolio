import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { User } from '@/types/auth';
import { AuthContext, type AuthContextValue } from '../authContext';
import { RequireAuth } from './RequireAuth';

function makeUser(role: User['role']): User {
  return {
    id: `id-${role}`,
    fullName: 'Persona Demo',
    email: `${role}@demo.co`,
    phone: '3000000000',
    role,
    createdAt: new Date(0).toISOString(),
  };
}

function LoginProbe() {
  const { pathname, search } = useLocation();
  return <p>login:{`${pathname}${search}`}</p>;
}

function renderAt(path: string, auth: Pick<AuthContextValue, 'status' | 'user'>) {
  const value: AuthContextValue = {
    ...auth,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  };
  const router = createMemoryRouter(
    [
      { path: '/ingresar', element: <LoginProbe /> },
      {
        element: <RequireAuth />,
        children: [{ path: '/mi-cuenta', element: <p>contenido de mi cuenta</p> }],
      },
      {
        path: '/admin',
        element: <RequireAuth role="admin" />,
        children: [{ index: true, element: <p>contenido de admin</p> }],
      },
    ],
    { initialEntries: [path] },
  );
  return render(
    <AuthContext value={value}>
      <RouterProvider router={router} />
    </AuthContext>,
  );
}

describe('RequireAuth (guard de UX)', () => {
  it('sin sesión redirige al login recordando SOLO la ruta', () => {
    renderAt('/admin', { status: 'anonymous', user: null });
    expect(screen.getByText('login:/ingresar?volver=%2Fadmin')).toBeInTheDocument();
  });

  it('un user en /admin ve el 403 y NADA del contenido de admin', () => {
    renderAt('/admin', { status: 'authenticated', user: makeUser('user') });
    expect(
      screen.getByRole('heading', { name: 'No tienes permiso para ver esta página' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('contenido de admin')).not.toBeInTheDocument();
  });

  it('el admin ve el contenido de admin', () => {
    renderAt('/admin', { status: 'authenticated', user: makeUser('admin') });
    expect(screen.getByText('contenido de admin')).toBeInTheDocument();
  });

  it('un user con sesión entra a /mi-cuenta', () => {
    renderAt('/mi-cuenta', { status: 'authenticated', user: makeUser('user') });
    expect(screen.getByText('contenido de mi cuenta')).toBeInTheDocument();
  });

  it('mientras verifica la sesión no muestra contenido protegido', () => {
    renderAt('/admin', { status: 'loading', user: null });
    expect(screen.getByRole('status')).toHaveTextContent('Verificando tu sesión');
    expect(screen.queryByText('contenido de admin')).not.toBeInTheDocument();
  });
});
