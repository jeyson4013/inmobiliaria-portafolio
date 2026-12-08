import { TriangleAlert } from 'lucide-react';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { site } from '@/config/site';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp';

/**
 * Último recurso si algo falla de forma inesperada (o no carga una parte de la app tras un
 * despliegue). Nunca mostramos detalles técnicos al usuario: solo cómo seguir.
 */
export function RouteErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className="grid min-h-dvh place-items-center bg-niebla p-6">
      <title>{`Algo salió mal | ${site.name}`}</title>
      <div
        role="alert"
        className="flex max-w-md flex-col items-start gap-4 rounded-2xl bg-white p-8 ring-1 ring-linea"
      >
        <TriangleAlert aria-hidden="true" className="size-9 text-ladrillo" />
        <h1 className="text-3xl">{notFound ? 'Esta página no existe' : 'Algo salió mal'}</h1>
        <p className="text-tierra">
          Recarga la página para intentarlo de nuevo. Si el problema sigue, escríbenos y te ayudamos
          a encontrar tu inmueble.
        </p>
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="h-11 rounded-full bg-bosque px-5 font-bold text-white hover:bg-bosque-900"
          >
            Recargar
          </button>
          <a
            href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 place-items-center rounded-full bg-guayacan px-5 font-bold text-bosque-900"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
