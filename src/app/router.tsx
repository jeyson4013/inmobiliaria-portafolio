import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { RouteErrorPage } from '@/pages/RouteErrorPage';

/**
 * Rutas en español (URLs legibles y compartibles por WhatsApp).
 * Rendimiento: el inicio va en el paquete principal; el resto se descarga al navegar (lazy).
 */
export const router = createBrowserRouter([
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
        path: '*',
        lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).NotFoundPage }),
      },
    ],
  },
]);
