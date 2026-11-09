import { useId } from 'react';
import { cn } from '@/utils/cn';

interface ChoiceChipsProps<T extends string | number> {
  label: string;
  options: Array<{ value: T; label: string }>;
  value: T | undefined;
  /** undefined = "cualquiera". */
  onChange: (value: T | undefined) => void;
  anyLabel?: string;
}

/** Grupo de opciones tipo radio con apariencia de píldoras (accesible por teclado). */
export function ChoiceChips<T extends string | number>({
  label,
  options,
  value,
  onChange,
  anyLabel = 'Cualquiera',
}: ChoiceChipsProps<T>) {
  const name = useId();
  const all = [{ value: undefined, label: anyLabel }, ...options];
  return (
    <fieldset>
      <legend className="mb-1.5 font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {all.map((o) => {
          const checked = o.value === value;
          return (
            <label
              key={String(o.value)}
              className={cn(
                'flex h-11 cursor-pointer items-center rounded-full px-4 font-bold whitespace-nowrap ring-1 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-guayacan',
                checked
                  ? 'bg-bosque text-white ring-bosque'
                  : 'bg-white text-bosque ring-linea hover:bg-montana-100',
              )}
            >
              <input
                type="radio"
                name={name}
                className="sr-only"
                checked={checked}
                onChange={() => onChange(o.value)}
              />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
