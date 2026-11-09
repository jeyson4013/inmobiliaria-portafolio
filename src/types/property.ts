import type { Coordinates } from './api';

// Listas constantes: fuente única para tipos TS y validación zod.
export const OPERATION_TYPES = ['venta', 'arriendo'] as const;
export type OperationType = (typeof OPERATION_TYPES)[number];

export const PROPERTY_TYPES = ['apartamento', 'apartaestudio', 'penthouse'] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const PROPERTY_STATUSES = ['disponible', 'reservado', 'vendido', 'arrendado'] as const;
export type PropertyStatus = (typeof PROPERTY_STATUSES)[number];

/** Comunas de Medellín cubiertas por el MVP (filtro principal del comprador). */
export const COMMUNES = [
  'El Poblado',
  'Laureles-Estadio',
  'Belén',
  'La América',
  'Robledo',
  'Buenos Aires',
] as const;
export type Commune = (typeof COMMUNES)[number];

export const AMENITIES = [
  'piscina',
  'gimnasio',
  'porteria_24h',
  'ascensor',
  'balcon',
  'terraza',
  'zona_bbq',
  'juegos_infantiles',
  'coworking',
  'parqueadero_visitantes',
  'vista_ciudad',
  'pet_friendly',
] as const;
export type Amenity = (typeof AMENITIES)[number];

/** Estrato socioeconómico (Colombia): influye en decisión de compra y servicios. */
export type Stratum = 1 | 2 | 3 | 4 | 5 | 6;

export interface PropertyImage {
  url: string;
  alt: string;
}

export interface PropertyLocation {
  neighborhood: string;
  commune: Commune;
  address?: string;
  coordinates: Coordinates;
}

/** Entidad de dominio que consumen los componentes. */
export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  operation: OperationType;
  type: PropertyType;
  status: PropertyStatus;
  /** Precio en COP (venta: total; arriendo: canon mensual). */
  price: number;
  adminFee?: number;
  areaM2: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpots: number;
  stratum: Stratum;
  floor?: number;
  yearBuilt?: number;
  amenities: Amenity[];
  images: PropertyImage[];
  location: PropertyLocation;
  isFeatured: boolean;
  /** Fecha ISO 8601. */
  publishedAt: string;
}

export type PropertySort = 'recent' | 'price_asc' | 'price_desc';

/** Filtros del catálogo; todos opcionales. */
export interface PropertyFilters {
  operation?: OperationType;
  type?: PropertyType;
  commune?: Commune;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minBathrooms?: number;
  /** Búsqueda libre por título o barrio. */
  query?: string;
  sortBy?: PropertySort;
  page?: number;
  pageSize?: number;
}

/** Datos para crear un inmueble (el servidor asigna id, slug y fecha). */
export type PropertyInput = Omit<Property, 'id' | 'slug' | 'publishedAt'>;
export type PropertyUpdate = Partial<PropertyInput>;
