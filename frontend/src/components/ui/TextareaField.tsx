import { useId, type ComponentProps } from 'react';
import { cn } from '@/utils/cn';

interface TextareaFieldProps extends ComponentProps<'textarea'> {
  label: string;
  error?: string;
  hint?: string;
}

export function TextareaField({ label, error, hint, className, id, ...props }: TextareaFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={fieldId} className="font-bold">
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={cn(
          'min-h-28 resize-y rounded-lg border-2 bg-white px-3 py-2.5 text-base text-bosque placeholder:text-tierra/60',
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
