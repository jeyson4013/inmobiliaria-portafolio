import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { PropertyFilters } from '@/types/property';
import { parseFilters, toSearchParams } from '../filterParams';

/** Lee y actualiza los filtros del catálogo desde la URL. */
export function usePropertyFilters() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);

  /** Cambiar cualquier filtro vuelve a la página 1 (salvo que se cambie la página). */
  const update = useCallback(
    (changes: Partial<PropertyFilters>) => {
      const next = { ...filters, ...changes };
      if (!('page' in changes)) next.page = undefined;
      setParams(toSearchParams(next), { replace: !('page' in changes) });
    },
    [filters, setParams],
  );

  const clear = useCallback(() => setParams(new URLSearchParams()), [setParams]);

  return { filters, update, clear };
}
