import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireAuth } from '@/features/auth/components/RequireAuth';
import { HomePage } from '@/pages/HomePage';
import { RouteErrorPage } from '@/pages/RouteErrorPage';

/**
 * Rutas en español (URLs legibles y compartibles por WhatsApp).
 * Rendimiento: el inicio va en el paquete principal; el resto se descarga al navegar (lazy).
 * Seguridad: RequireAuth es solo UX; el servidor valida sesión y rol en cada endpoint.
 */
export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'inmuebles',
        lazy: async () => ({ Component: (await import('@/pages/PropertiesPage')).PropertiesPage }),
      },
      {
        path: 'inmuebles/:slug',
        lazy: async () => ({
          Component: (await import('@/pages/PropertyDetailPage')).PropertyDetailPage,
        }),
      },
      {
        path: 'contacto',
        lazy: async () => ({ Component: (await import('@/pages/ContactPage')).ContactPage }),
      },
      {
        path: 'politica-de-datos',
        lazy: async () => ({ Component: (await import('@/pages/PrivacyPage')).PrivacyPage }),
      },
      {
        path: 'ingresar',
        lazy: async () => ({ Component: (await import('@/pages/LoginPage')).LoginPage }),
      },
      {
        path: 'registro',
        lazy: async () => ({ Component: (await import('@/pages/RegisterPage')).RegisterPage }),
      },
      {
        // Cualquier cuenta con sesión.
        element: <RequireAuth />,
        children: [
          {
            path: 'mi-cuenta',
            lazy: async () => ({ Component: (await import('@/pages/AccountPage')).AccountPage }),
          },
        ],
      },
      {
        // Solo admin: un user ve el 403 y el chunk de admin nunca se descarga.
        path: 'admin',
        element: <RequireAuth role="admin" />,
        children: [
          {
            lazy: async () => ({
              Component: (await import('@/pages/admin/AdminLayout')).AdminLayout,
            }),
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (await import('@/pages/admin/AdminHomePage')).AdminHomePage,
                }),
              },
              {
                path: 'bitacora',
                lazy: async () => ({
                  Component: (await import('@/pages/admin/AuditLogPage')).AuditLogPage,
                }),
              },
            ],
          },
        ],
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).NotFoundPage }),
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
