import { ChoiceChips } from '@/components/ui/ChoiceChips';
import { SelectField } from '@/components/ui/SelectField';
import { COMMUNES, OPERATION_TYPES, PROPERTY_TYPES, type PropertyFilters } from '@/types/property';
import { formatCOPShort } from '@/utils/format';
import { BEDROOM_OPTIONS, BUDGET_OPTIONS, OPERATION_LABELS, PROPERTY_TYPE_LABELS } from '../labels';
import { SearchInput } from './SearchInput';

interface PropertyFiltersPanelProps {
  filters: PropertyFilters;
  onChange: (changes: Partial<PropertyFilters>) => void;
}

/** Filtros del catálogo. Cada cambio se refleja en la URL al instante. */
export function PropertyFiltersPanel({ filters, onChange }: PropertyFiltersPanelProps) {
  const budgets = filters.operation ? BUDGET_OPTIONS[filters.operation] : [];

  return (
    <div className="flex flex-col gap-6">
      <SearchInput
        value={filters.query ?? ''}
        onSearch={(query) => onChange({ query: query || undefined })}
      />

      <ChoiceChips
        label="¿Qué buscas?"
        anyLabel="Todo"
        value={filters.operation}
        options={OPERATION_TYPES.map((v) => ({ value: v, label: OPERATION_LABELS[v] }))}
        // Al cambiar de venta a arriendo, el presupuesto anterior ya no aplica
        onChange={(operation) => onChange({ operation, maxPrice: undefined })}
      />

      <SelectField
        label="Comuna"
        placeholder="Todas las comunas"
        value={filters.commune ?? ''}
        options={COMMUNES.map((c) => ({ value: c, label: c }))}
        onChange={(e) => onChange({ commune: COMMUNES.find((c) => c === e.target.value) })}
      />

      <SelectField
        label={filters.operation === 'arriendo' ? 'Canon máximo al mes' : 'Presupuesto máximo'}
        placeholder={filters.operation ? 'Sin límite' : 'Elige venta o arriendo'}
        disabled={!filters.operation}
        value={filters.maxPrice ? String(filters.maxPrice) : ''}
        options={budgets.map((b) => ({ value: String(b), label: `Hasta ${formatCOPShort(b)}` }))}
        onChange={(e) =>
          onChange({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
        }
      />

      <ChoiceChips
        label="Habitaciones"
        value={filters.minBedrooms}
        options={BEDROOM_OPTIONS.map((n) => ({ value: n, label: `${n}+` }))}
        onChange={(minBedrooms) => onChange({ minBedrooms })}
      />

      <SelectField
        label="Tipo de inmueble"
        placeholder="Todos los tipos"
        value={filters.type ?? ''}
        options={PROPERTY_TYPES.map((t) => ({ value: t, label: PROPERTY_TYPE_LABELS[t] }))}
        onChange={(e) => onChange({ type: PROPERTY_TYPES.find((t) => t === e.target.value) })}
      />
    </div>
  );
}
