import type { Property } from '@/types/property';
import { cn } from '@/utils/cn';
import { formatCOP } from '@/utils/format';

/** Precio principal + administración (dato decisivo para el presupuesto mensual). */
export function PriceTag({
  property: p,
  compact = false,
}: {
  property: Property;
  compact?: boolean;
}) {
  return (
    <div>
      <p
        className={cn(
          'font-display font-bold text-ladrillo',
          compact ? 'text-lg whitespace-nowrap sm:text-xl' : 'text-3xl sm:text-4xl',
        )}
      >
        {formatCOP(p.price)}
        {p.operation === 'arriendo' && (
          <span className="text-base font-normal text-tierra"> /mes</span>
        )}
      </p>
      {p.adminFee !== undefined && !compact && (
        <p className="mt-1 text-tierra">Administración: {formatCOP(p.adminFee)} al mes</p>
      )}
    </div>
  );
}
