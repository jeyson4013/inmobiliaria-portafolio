import type {
  Amenity,
  OperationType,
  PropertySort,
  PropertyStatus,
  PropertyType,
} from '@/types/property';

/** Textos visibles para el usuario (los valores internos nunca se muestran). */
export const OPERATION_LABELS: Record<OperationType, string> = {
  venta: 'Venta',
  arriendo: 'Arriendo',
};

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartamento: 'Apartamento',
  apartaestudio: 'Apartaestudio',
  penthouse: 'Penthouse',
};

export const STATUS_LABELS: Record<PropertyStatus, string> = {
  disponible: 'Disponible',
  reservado: 'Reservado',
  vendido: 'Vendido',
  arrendado: 'Arrendado',
};

export const SORT_LABELS: Record<PropertySort, string> = {
  recent: 'Más recientes',
  price_asc: 'Menor precio',
  price_desc: 'Mayor precio',
};

/** Presupuestos máximos típicos en Medellín (COP). */
export const BUDGET_OPTIONS: Record<OperationType, number[]> = {
  venta: [300_000_000, 450_000_000, 600_000_000, 900_000_000, 1_300_000_000, 2_000_000_000],
  arriendo: [2_000_000, 3_000_000, 4_000_000, 6_000_000, 8_000_000],
};

export const BEDROOM_OPTIONS = [1, 2, 3, 4] as const;

export const AMENITY_LABELS: Record<Amenity, string> = {
  piscina: 'Piscina',
  gimnasio: 'Gimnasio',
  porteria_24h: 'Portería 24 horas',
  ascensor: 'Ascensor',
  balcon: 'Balcón',
  terraza: 'Terraza',
  zona_bbq: 'Zona BBQ',
  juegos_infantiles: 'Juegos infantiles',
  coworking: 'Coworking',
  parqueadero_visitantes: 'Parqueadero de visitantes',
  vista_ciudad: 'Vista a la ciudad',
  pet_friendly: 'Se aceptan mascotas',
};
