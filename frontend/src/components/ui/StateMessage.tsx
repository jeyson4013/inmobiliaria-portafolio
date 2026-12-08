import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StateMessageProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  /** Acción que saca al usuario del estado vacío o de error. */
  action?: ReactNode;
  tone?: 'neutral' | 'error';
  /** h1 cuando el mensaje ES el contenido principal de la página (ej. 404). */
  headingLevel?: 'h1' | 'h2';
}

/** Estados "vacío" y "error": siempre explican qué pasó y qué hacer. */
export function StateMessage({
  icon: Icon,
  title,
  description,
  action,
  tone = 'neutral',
  headingLevel: Heading = 'h2',
}: StateMessageProps) {
  return (
    <div
      role={tone === 'error' ? 'alert' : undefined}
      className="flex flex-col items-start gap-3 rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8"
    >
      <Icon
        aria-hidden="true"
        className={cn('size-8', tone === 'error' ? 'text-ladrillo' : 'text-montana')}
      />
      <Heading className="text-2xl">{title}</Heading>
      {description && <p className="max-w-prose text-tierra">{description}</p>}
      {action && <div className="w-full pt-2 sm:w-auto [&>*]:w-full sm:[&>*]:w-auto">{action}</div>}
    </div>
  );
}
