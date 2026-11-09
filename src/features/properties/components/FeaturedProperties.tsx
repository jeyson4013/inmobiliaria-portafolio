import { RefreshCw } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { getUserMessage } from '@/services';
import { useFeaturedProperties } from '../hooks/useProperties';
import { PropertyGrid } from './PropertyGrid';

/** Destacados en el inicio: lleva al visitante directo a fichas reales. */
export function FeaturedProperties() {
  const { state, retry } = useFeaturedProperties(3);

  return (
    <section aria-labelledby="titulo-destacados" className="py-12 sm:py-16">
      <Container>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="titulo-destacados" className="text-3xl sm:text-4xl">
              Recién publicados
            </h2>
            <p className="mt-2 text-tierra">
              Apartamentos disponibles que puedes visitar esta semana.
            </p>
          </div>
          <ButtonLink to="/inmuebles" variant="outline" className="w-full sm:w-auto">
            Ver todos los inmuebles
          </ButtonLink>
        </div>

        {state.status === 'error' ? (
          <div
            role="alert"
            className="flex flex-col items-start gap-3 rounded-2xl bg-white p-6 ring-1 ring-linea"
          >
            <p>{getUserMessage(state.error)}</p>
            <Button variant="outline" onClick={retry}>
              <RefreshCw aria-hidden="true" className="size-4" />
              Intentar de nuevo
            </Button>
          </div>
        ) : (
          <PropertyGrid
            properties={state.data}
            loading={state.status === 'loading'}
            skeletonCount={3}
            className="lg:grid-cols-3"
          />
        )}
      </Container>
    </section>
  );
}
