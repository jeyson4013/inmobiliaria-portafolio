import { normalizeText } from '@/utils/text';
import type { Property, PropertyFilters, PropertySort } from '@/types/property';

function matches(property: Property, f: PropertyFilters): boolean {
  if (f.operation && property.operation !== f.operation) return false;
  if (f.type && property.type !== f.type) return false;
  if (f.commune && property.location.commune !== f.commune) return false;
  if (f.minPrice !== undefined && property.price < f.minPrice) return false;
  if (f.maxPrice !== undefined && property.price > f.maxPrice) return false;
  if (f.minBedrooms !== undefined && property.bedrooms < f.minBedrooms) return false;
  if (f.minBathrooms !== undefined && property.bathrooms < f.minBathrooms) return false;
  if (f.query) {
    const haystack = normalizeText(
      `${property.title} ${property.location.neighborhood} ${property.location.commune}`,
    );
    if (!haystack.includes(normalizeText(f.query))) return false;
  }
  return true;
}

const SORTERS: Record<PropertySort, (a: Property, b: Property) => number> = {
  recent: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
};

/** Filtrado + orden en memoria (replica el comportamiento esperado del backend). */
export function applyFilters(properties: Property[], filters: PropertyFilters): Property[] {
  return properties.filter((p) => matches(p, filters)).sort(SORTERS[filters.sortBy ?? 'recent']);
}
