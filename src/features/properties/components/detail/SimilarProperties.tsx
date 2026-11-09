import type { Property } from '@/types/property';
import { useSimilarProperties } from '../../hooks/useProperty';
import { PropertyGrid } from '../PropertyGrid';

/** Mantiene al visitante navegando si este inmueble no le convence del todo. */
export function SimilarProperties({ property }: { property: Property }) {
  const { state } = useSimilarProperties(property);
  if (state.status === 'error' || (state.status === 'success' && state.data.length === 0))
    return null;
  return (
    <section aria-labelledby="titulo-similares">
      <h2 id="titulo-similares" className="text-2xl sm:text-3xl">
        También te puede interesar
      </h2>
      <PropertyGrid
        properties={state.data}
        loading={state.status === 'loading'}
        skeletonCount={3}
        className="mt-6 lg:grid-cols-3"
      />
    </section>
  );
}
