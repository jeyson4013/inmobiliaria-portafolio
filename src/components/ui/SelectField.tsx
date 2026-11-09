import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label: string;
  options: Option[];
  /** Texto de la opción vacía (ej. "Todas las comunas"). */
  placeholder?: string;
  hideLabel?: boolean;
}

/** Select nativo: el más usable en celular (abre el selector del sistema). */
export function SelectField({
  label,
  options,
  placeholder,
  hideLabel,
  className,
  id,
  ...props
}: SelectFieldProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={selectId} className={cn('font-bold', hideLabel && 'sr-only')}>
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          className="h-12 w-full appearance-none rounded-lg border-2 border-linea bg-white pr-10 pl-3 text-base text-bosque focus:border-montana"
          {...props}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-tierra"
        />
      </div>
    </div>
  );
}
