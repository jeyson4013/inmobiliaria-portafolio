import { useAsync } from '@/hooks/useAsync';
import { propertyService } from '@/services';
import type { PropertyFilters } from '@/types/property';

export const CATALOG_PAGE_SIZE = 8;

export function useProperties(filters: PropertyFilters) {
  const request = { ...filters, pageSize: CATALOG_PAGE_SIZE };
  return useAsync(JSON.stringify(request), () => propertyService.list(request));
}

export function useFeaturedProperties(limit = 3) {
  return useAsync(`featured-${limit}`, () => propertyService.getFeatured(limit));
}
