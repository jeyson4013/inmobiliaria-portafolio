import { RefreshCw, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StateMessage } from '@/components/ui/StateMessage';
import { WhatsAppButton } from '@/features/leads/components/WhatsAppButton';
import { getUserMessage } from '@/services';
import type { AsyncState } from '@/hooks/useAsync';
import type { Paginated } from '@/types/api';
import type { Property } from '@/types/property';
import { Pagination } from './Pagination';
import { PropertyGrid } from './PropertyGrid';

interface CatalogResultsProps {
  state: AsyncState<Paginated<Property>>;
  onRetry: () => void;
  onClear: () => void;
  onPageChange: (page: number) => void;
}

/** Los 4 estados obligatorios del catálogo: carga, error, vacío y resultados. */
export function CatalogResults({ state, onRetry, onClear, onPageChange }: CatalogResultsProps) {
  if (state.status === 'error') {
    return (
      <StateMessage
        tone="error"
        icon={RefreshCw}
        title="No pudimos cargar los inmuebles"
        description={getUserMessage(state.error)}
        action={<Button onClick={onRetry}>Intentar de nuevo</Button>}
      />
    );
  }

  const result = state.data;
  if (state.status === 'success' && result?.total === 0) {
    return (
      <StateMessage
        icon={SearchX}
        title="No hay inmuebles con estos filtros"
        description="Prueba con otra comuna o un presupuesto más amplio. También podemos buscar por ti: cuéntanos qué necesitas."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" onClick={onClear}>
              Quitar filtros
            </Button>
            <WhatsAppButton
              label="Que un asesor me ayude"
              message="Hola, busco apartamento en Medellín y no encontré lo que necesito en la página. ¿Me ayudan?"
            />
          </div>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <PropertyGrid properties={result?.items} loading={state.status === 'loading'} />
      {result && (
        <Pagination page={result.page} totalPages={result.totalPages} onPageChange={onPageChange} />
      )}
    </div>
  );
}
