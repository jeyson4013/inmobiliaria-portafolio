import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { LoginPage } from './LoginPage';

function Where() {
  const { pathname } = useLocation();
  return <p>estoy en:{pathname}</p>;
}

/** Flujo crítico con los servicios reales del modo demo (mock + localStorage). */
function renderLogin(path: string) {
  const router = createMemoryRouter(
    [
      { path: '/ingresar', element: <LoginPage /> },
      { path: '*', element: <Where /> },
    ],
    { initialEntries: [path] },
  );
  render(
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>,
  );
  return router;
}

describe('flujo de login (modo demo)', () => {
  it('muestra un error genérico con contraseña errada y no navega', async () => {
    const user = userEvent.setup();
    renderLogin('/ingresar');
    await user.type(await screen.findByLabelText('Correo electrónico'), 'admin@demo.co');
    await user.type(screen.getByLabelText('Contraseña'), 'incorrecta-123');
    await user.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(await screen.findByText('Correo o contraseña incorrectos.')).toBeInTheDocument();
    expect(screen.getByLabelText('Contraseña')).toHaveValue(''); // Se borra la contraseña.
  });

  it('el admin de demo entra en un clic y llega a /admin', async () => {
    const user = userEvent.setup();
    renderLogin('/ingresar');
    await user.click(await screen.findByRole('button', { name: 'Entrar como admin' }));
    expect(await screen.findByText('estoy en:/admin')).toBeInTheDocument();
  });

  it('respeta ?volver= con una ruta interna', async () => {
    const user = userEvent.setup();
    renderLogin('/ingresar?volver=%2Finmuebles%3Foperacion%3Dventa');
    await user.click(await screen.findByRole('button', { name: 'Entrar como usuario' }));
    expect(await screen.findByText('estoy en:/inmuebles')).toBeInTheDocument();
  });

  it('IGNORA ?volver= hacia otro sitio (redirección abierta) y usa el inicio del rol', async () => {
    const user = userEvent.setup();
    const router = renderLogin('/ingresar?volver=https%3A%2F%2Fevil.com');
    await user.click(await screen.findByRole('button', { name: 'Entrar como usuario' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/mi-cuenta'));
  });

  it('marca la página como noindex', async () => {
    renderLogin('/ingresar');
    await screen.findByRole('heading', { name: 'Ingresar' });
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });
});
