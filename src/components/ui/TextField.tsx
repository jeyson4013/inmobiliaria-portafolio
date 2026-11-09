import { useId, type ComponentProps } from 'react';
import { cn } from '@/utils/cn';

interface TextFieldProps extends ComponentProps<'input'> {
  label: string;
  error?: string;
  hint?: string;
}

/** Campo de texto con etiqueta, ayuda y error accesibles (aria-describedby). */
export function TextField({ label, error, hint, className, id, ...props }: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="font-bold">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'h-12 rounded-lg border-2 bg-white px-3 text-base text-bosque placeholder:text-tierra/60',
          error ? 'border-ladrillo' : 'border-linea focus:border-montana',
        )}
        {...props}
      />
      {hint && !error && (
        <p id={hintId} className="text-sm text-tierra">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-sm font-bold text-ladrillo">
          {error}
        </p>
      )}
    </div>
  );
}
