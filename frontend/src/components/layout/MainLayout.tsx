import { Outlet, ScrollRestoration, useMatch, useNavigation } from 'react-router-dom';
import { WhatsAppFloatingButton } from '@/features/leads/components/WhatsAppFloatingButton';
import { Footer } from './Footer';
import { Header } from './Header';

/** Estructura común de todas las páginas. */
export function MainLayout() {
  // La ficha tiene su propia barra de contacto inferior en móvil.
  const isDetail = useMatch('/inmuebles/:slug') !== null;
  // Mientras se descarga la siguiente página: barra fina arriba (el usuario sabe que respondió)
  const isNavigating = useNavigation().state === 'loading';
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      {isNavigating && (
        <div
          role="progressbar"
          aria-label="Cargando página"
          className="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-guayacan"
        />
      )}
      <Header />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <Footer withBottomBar={isDetail} />
      {!isDetail && <WhatsAppFloatingButton />}
      <ScrollRestoration />
    </div>
  );
}
