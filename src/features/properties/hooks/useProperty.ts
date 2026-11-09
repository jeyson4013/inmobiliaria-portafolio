import { useAsync } from '@/hooks/useAsync';
import { propertyService } from '@/services';
import type { Property } from '@/types/property';

export function useProperty(slug: string) {
  return useAsync(`property-${slug}`, () => propertyService.getBySlug(slug));
}

/** Similares: misma operación, preferiblemente misma comuna; completa con otras comunas. */
export function useSimilarProperties(property: Property | undefined, limit = 3) {
  return useAsync(`similar-${property?.id ?? 'none'}`, async () => {
    if (!property) return [];
    const base = { operation: property.operation, pageSize: limit + 1 };
    const [sameCommune, sameOperation] = await Promise.all([
      propertyService.list({ ...base, commune: property.location.commune }),
      propertyService.list({ ...base, pageSize: 12 }),
    ]);
    const seen = new Set([property.id]);
    return [...sameCommune.items, ...sameOperation.items]
      .filter((p) => !seen.has(p.id) && seen.add(p.id))
      .slice(0, limit);
  });
}
