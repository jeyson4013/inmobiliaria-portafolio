import { COMMUNES, OPERATION_TYPES, PROPERTY_TYPES, type PropertyFilters } from '@/types/property';
import type { PropertySort } from '@/types/property';

/**
 * Filtros <-> URL. La URL es la fuente de verdad: los filtros se pueden compartir por WhatsApp.
 * Seguridad: cada parámetro se valida contra una lista permitida (allowlist); lo desconocido se ignora.
 */
const SORTS: readonly PropertySort[] = ['recent', 'price_asc', 'price_desc'];

export const PARAM = {
  operation: 'operacion',
  type: 'tipo',
  commune: 'comuna',
  maxPrice: 'precioMax',
  minBedrooms: 'habitaciones',
  query: 'q',
  sortBy: 'orden',
  page: 'pagina',
} as const;

function oneOf<T extends string>(value: string | null, allowed: readonly T[]): T | undefined {
  return allowed.find((item) => item === value);
}

function positiveInt(value: string | null, max: number): number | undefined {
  if (!value || !/^\d{1,13}$/.test(value)) return undefined;
  const n = Number(value);
  return n > 0 && n <= max ? n : undefined;
}

export function parseFilters(params: URLSearchParams): PropertyFilters {
  const query = params.get(PARAM.query)?.trim().slice(0, 60);
  return {
    operation: oneOf(params.get(PARAM.operation), OPERATION_TYPES),
    type: oneOf(params.get(PARAM.type), PROPERTY_TYPES),
    commune: oneOf(params.get(PARAM.commune), COMMUNES),
    maxPrice: positiveInt(params.get(PARAM.maxPrice), 50_000_000_000),
    minBedrooms: positiveInt(params.get(PARAM.minBedrooms), 10),
    query: query || undefined,
    sortBy: oneOf(params.get(PARAM.sortBy), SORTS),
    page: positiveInt(params.get(PARAM.page), 1000),
  };
}

export function toSearchParams(filters: PropertyFilters): URLSearchParams {
  const params = new URLSearchParams();
  (Object.keys(PARAM) as Array<keyof typeof PARAM>).forEach((key) => {
    const value = filters[key];
    const isDefault = (key === 'sortBy' && value === 'recent') || (key === 'page' && value === 1);
    if (value !== undefined && value !== '' && !isDefault) params.set(PARAM[key], String(value));
  });
  return params;
}

/** Cuántos filtros eligió el usuario (para el botón "Filtros (n)" en móvil). */
export function countActiveFilters(f: PropertyFilters): number {
  return [f.operation, f.type, f.commune, f.maxPrice, f.minBedrooms, f.query].filter(
    (v) => v !== undefined,
  ).length;
}
