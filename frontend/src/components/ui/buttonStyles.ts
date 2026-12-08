import { cn } from '@/utils/cn';

export type Variant = 'contact' | 'primary' | 'outline' | 'ghost';
export type Size = 'md' | 'lg';

/** contact = guayacán: reservado para acciones que generan un lead (WhatsApp, enviar datos). */
const VARIANTS: Record<Variant, string> = {
  contact: 'bg-guayacan text-bosque-900 hover:bg-guayacan-600',
  primary: 'bg-bosque text-white hover:bg-bosque-900',
  outline: 'border-2 border-bosque text-bosque hover:bg-bosque hover:text-white',
  ghost: 'text-bosque hover:bg-montana-100',
};

const SIZES: Record<Size, string> = {
  md: 'h-11 px-5 text-base',
  // lg baja de tamaño en pantallas muy pequeñas para que el texto quepa en una línea
  lg: 'h-13 px-6 text-base sm:px-7 sm:text-lg',
};

export interface StyleOptions {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function buttonClasses({ variant = 'primary', size = 'md', className }: StyleOptions = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}
