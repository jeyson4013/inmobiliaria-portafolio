import { Check, Circle } from 'lucide-react';
import { checkPassword, PASSWORD_MIN } from '@/services';
import { cn } from '@/utils/cn';

interface PasswordRequirementsProps {
  password: string;
  email: string;
  fullName: string;
}

/** Requisitos en vivo: el usuario sabe qué falta antes de enviar (menos frustración, más registros). */
export function PasswordRequirements({ password, email, fullName }: PasswordRequirementsProps) {
  const check = checkPassword(password, { email, fullName });
  const rules = [
    { ok: check.minLength, text: `Al menos ${PASSWORD_MIN} caracteres` },
    { ok: password.length > 0 && check.notCommon, text: 'Que no sea una contraseña común' },
    { ok: password.length > 0 && check.notPersonal, text: 'Sin tu nombre ni tu correo' },
  ];
  return (
    <ul className="mt-1 flex flex-col gap-1" aria-label="Requisitos de la contraseña">
      {rules.map((rule) => (
        <li
          key={rule.text}
          className={cn('flex items-center gap-2', rule.ok ? 'text-montana' : 'text-tierra')}
        >
          {rule.ok ? (
            <Check aria-hidden="true" className="size-4 shrink-0" />
          ) : (
            <Circle aria-hidden="true" className="size-4 shrink-0" />
          )}
          <span>
            {rule.text}
            <span className="sr-only">{rule.ok ? ': cumple' : ': pendiente'}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
