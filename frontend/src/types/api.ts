/** Respuesta paginada estándar (contrato con la futura API en Python). */
export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/** Coordenadas geográficas (WGS84), válidas para Leaflet o Google Maps. */
export interface Coordinates {
  lat: number;
  lng: number;
}
