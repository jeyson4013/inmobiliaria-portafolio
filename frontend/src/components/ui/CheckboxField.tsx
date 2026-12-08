import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CheckboxFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: ReactNode;
  error?: string;
}

/** Casilla con área táctil amplia (toda la fila es clicable). */
export function CheckboxField({ label, error, className, id, ...props }: CheckboxFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-start gap-3">
        <input
          id={fieldId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 size-6 shrink-0 cursor-pointer accent-bosque"
          {...props}
        />
        <label htmlFor={fieldId} className="cursor-pointer text-sm leading-relaxed text-tierra">
          {label}
        </label>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-sm font-bold text-ladrillo">
          {error}
        </p>
      )}
    </div>
  );
}
