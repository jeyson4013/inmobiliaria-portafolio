import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PageMeta } from '@/components/layout/PageMeta';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { CatalogResults } from '@/features/properties/components/CatalogResults';
import { PropertyFiltersPanel } from '@/features/properties/components/PropertyFiltersPanel';
import { ResultsToolbar } from '@/features/properties/components/ResultsToolbar';
import { countActiveFilters } from '@/features/properties/filterParams';
import { useProperties } from '@/features/properties/hooks/useProperties';
import { usePropertyFilters } from '@/features/properties/hooks/usePropertyFilters';
import type { PropertyFilters } from '@/types/property';

function titleFor(f: PropertyFilters): string {
  const what =
    f.operation === 'venta' ? 'en venta' : f.operation === 'arriendo' ? 'en arriendo' : '';
  const where = f.commune ? `en ${f.commune}` : 'en Medellín';
  return ['Apartamentos', what, where].filter(Boolean).join(' ');
}

export function PropertiesPage() {
  const { filters, update, clear } = usePropertyFilters();
  const { state, retry } = useProperties(filters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const active = countActiveFilters(filters);
  const title = titleFor(filters);

  const goToPage = (page: number) => {
    update({ page });
    document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageMeta
        title={title}
        description={`${title}: fotos, precio y ubicación. Agenda tu visita por WhatsApp.`}
      />

      <section className="border-b border-linea bg-white">
        <Container className="py-8 sm:py-12">
          <h1 className="text-[2rem] sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-tierra">
            Filtra por comuna, presupuesto y habitaciones. Comparte esta búsqueda copiando el
            enlace.
          </p>
        </Container>
      </section>

      <Container className="grid gap-8 py-8 lg:grid-cols-[18rem_1fr] lg:gap-10 lg:py-12">
        <aside aria-label="Filtros">
          <div className="flex gap-3 lg:hidden">
            <Button
              variant="outline"
              className="flex-1"
              aria-expanded={filtersOpen}
              aria-controls="panel-filtros"
              onClick={() => setFiltersOpen((v) => !v)}
            >
              {filtersOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <SlidersHorizontal aria-hidden="true" className="size-5" />
              )}
              {filtersOpen ? 'Cerrar filtros' : `Filtros${active ? ` (${active})` : ''}`}
            </Button>
            {active > 0 && (
              <Button variant="ghost" onClick={clear}>
                Limpiar
              </Button>
            )}
          </div>

          <div
            id="panel-filtros"
            className={`${filtersOpen ? 'mt-4 block' : 'hidden'} rounded-2xl bg-white p-5 ring-1 ring-linea lg:sticky lg:top-24 lg:mt-0 lg:block`}
          >
            <PropertyFiltersPanel filters={filters} onChange={update} />
            {active > 0 && (
              <Button variant="ghost" className="mt-6 hidden w-full lg:inline-flex" onClick={clear}>
                Limpiar filtros
              </Button>
            )}
            <Button className="mt-6 w-full lg:hidden" onClick={() => setFiltersOpen(false)}>
              Ver resultados
            </Button>
          </div>
        </aside>

        <div id="resultados" className="flex scroll-mt-24 flex-col gap-6">
          <h2 className="sr-only">Resultados de la búsqueda</h2>
          <ResultsToolbar
            total={state.data?.total}
            sortBy={filters.sortBy ?? 'recent'}
            onSortChange={(sortBy) => update({ sortBy })}
          />
          <CatalogResults state={state} onRetry={retry} onClear={clear} onPageChange={goToPage} />
        </div>
      </Container>
    </>
  );
}
