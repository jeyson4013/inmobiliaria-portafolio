import { MapPinned } from 'lucide-react';
import type { Coordinates } from '@/types/api';

/** Respaldo si el mapa no carga (sin conexión, key inválida o bloqueada): el usuario igual llega. */
export function MapFallback({ coordinates }: { coordinates: Coordinates }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 bg-montana-100 p-6 text-center">
      <MapPinned aria-hidden="true" className="size-10 text-montana" />
      <p className="max-w-xs text-tierra">
        No pudimos mostrar el mapa aquí. Puedes verlo directamente en Google Maps.
      </p>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-bosque underline"
      >
        Abrir en Google Maps
      </a>
    </div>
  );
}
