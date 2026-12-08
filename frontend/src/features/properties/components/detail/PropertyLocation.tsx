import { lazy, Suspense } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Spinner } from '@/components/ui/Spinner';
import { buttonClasses } from '@/components/ui/buttonStyles';
import type { Property } from '@/types/property';
import { formatCOPShort } from '@/utils/format';

const PropertyMap = lazy(() => import('./PropertyMap'));

/** Precio corto para el marcador: $890M / $3,8M al mes. */
function markerLabel(p: Property): string {
  const short = formatCOPShort(p.price).replace(' millones', 'M');
  return p.operation === 'arriendo' ? `${short}/mes` : short;
}

export function PropertyLocation({ property: p }: { property: Property }) {
  const { lat, lng } = p.location.coordinates;
  return (
    <section aria-labelledby="titulo-ubicacion">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="titulo-ubicacion" className="text-2xl">
            Ubicación
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-tierra">
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-montana" />
            {p.location.neighborhood}, {p.location.commune}, Medellín
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({ variant: 'outline', className: 'w-full sm:w-auto' })}
        >
          <Navigation aria-hidden="true" className="size-5" />
          Cómo llegar
        </a>
      </div>

      <div className="mt-4 h-72 overflow-hidden rounded-2xl ring-1 ring-linea sm:h-96">
        <Suspense
          fallback={
            <div className="grid size-full place-items-center bg-montana-100">
              <Spinner label="Cargando mapa…" />
            </div>
          }
        >
          <PropertyMap
            coordinates={p.location.coordinates}
            label={markerLabel(p)}
            title={p.title}
          />
        </Suspense>
      </div>
      <p className="mt-2 text-sm text-tierra">
        Ubicación aproximada. La dirección exacta se comparte al agendar la visita.
      </p>
    </section>
  );
}
