import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Tone = 'venta' | 'arriendo' | 'neutral' | 'alerta';

const TONES: Record<Tone, string> = {
  venta: 'bg-bosque text-white',
  arriendo: 'bg-montana-100 text-bosque',
  neutral: 'bg-white text-tierra ring-1 ring-linea',
  alerta: 'bg-ladrillo text-white',
};

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

/** Etiqueta corta: tipo de operación o estado del inmueble. */
export function Badge({ tone = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-1 text-sm font-bold',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
