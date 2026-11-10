import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PasswordFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: string;
  error?: string;
  /** Contenido de ayuda bajo el campo (ej. requisitos de la contraseña). */
  hint?: ReactNode;
}

/** Contraseña con botón "Mostrar" (menos errores al escribir en el celular). */
export function PasswordField({ label, error, hint, className, id, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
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
      <div className="relative">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          autoCapitalize="none"
          spellCheck={false}
          className={cn(
            'h-12 w-full rounded-lg border-2 bg-white pr-14 pl-3 text-base text-bosque',
            error ? 'border-ladrillo' : 'border-linea focus:border-montana',
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
          aria-controls={inputId}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-lg text-tierra hover:text-bosque"
        >
          {visible ? (
            <EyeOff aria-hidden="true" className="size-5" />
          ) : (
            <Eye aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>
      {hint && (
        <div id={hintId} className="text-sm text-tierra">
          {hint}
        </div>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-sm font-bold text-ladrillo">
          {error}
        </p>
      )}
    </div>
  );
}
