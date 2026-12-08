import { SelectField } from '@/components/ui/SelectField';
import type { PropertySort } from '@/types/property';
import { SORT_LABELS } from '../labels';

interface ResultsToolbarProps {
  total?: number;
  sortBy: PropertySort;
  onSortChange: (sort: PropertySort) => void;
}

const SORT_OPTIONS = (Object.keys(SORT_LABELS) as PropertySort[]).map((v) => ({
  value: v,
  label: SORT_LABELS[v],
}));

export function ResultsToolbar({ total, sortBy, onSortChange }: ResultsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <p aria-live="polite" className="text-lg font-bold">
        {total === undefined
          ? 'Buscando inmuebles…'
          : `${total} ${total === 1 ? 'inmueble encontrado' : 'inmuebles encontrados'}`}
      </p>
      <SelectField
        label="Ordenar por"
        className="sm:w-56"
        value={sortBy}
        options={SORT_OPTIONS}
        onChange={(e) =>
          onSortChange(SORT_OPTIONS.find((o) => o.value === e.target.value)?.value ?? 'recent')
        }
      />
    </div>
  );
}
