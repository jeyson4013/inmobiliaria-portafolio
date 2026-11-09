import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  Map as GoogleMap,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { env } from '@/config/env';
import type { Coordinates } from '@/types/api';
import { MapFallback } from './MapFallback';

interface PropertyMapProps {
  coordinates: Coordinates;
  /** Texto del marcador (precio corto). */
  label: string;
  title: string;
}

function MapContent({ coordinates, label, title }: PropertyMapProps) {
  const status = useApiLoadingStatus();
  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return <MapFallback coordinates={coordinates} />;
  }
  return (
    <GoogleMap
      mapId={env.googleMapsMapId}
      defaultCenter={coordinates}
      defaultZoom={15}
      // "cooperative": en celular se mueve con dos dedos, así no atrapa el scroll de la página
      gestureHandling="cooperative"
      disableDefaultUI
      zoomControl
      fullscreenControl
      clickableIcons={false}
      className="size-full"
    >
      <AdvancedMarker position={coordinates} title={title}>
        <div className="relative rounded-full bg-bosque px-3 py-1.5 font-display text-sm font-bold whitespace-nowrap text-white shadow-lg after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-6 after:border-transparent after:border-t-bosque">
          {label}
        </div>
      </AdvancedMarker>
    </GoogleMap>
  );
}

/**
 * Mapa de Google (cargado bajo demanda). Sin key configurada muestra un respaldo funcional.
 * Exportación por defecto para React.lazy: la librería solo se descarga en la ficha.
 */
export default function PropertyMap(props: PropertyMapProps) {
  if (!env.googleMapsApiKey || !env.googleMapsMapId)
    return <MapFallback coordinates={props.coordinates} />;
  return (
    <APIProvider apiKey={env.googleMapsApiKey} language="es" region="CO">
      <MapContent {...props} />
    </APIProvider>
  );
}
