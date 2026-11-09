import { Bath, BedDouble, Car, MapPin, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import type { Property } from '@/types/property';
import { formatArea, formatCOP, plural } from '@/utils/format';
import { OPERATION_LABELS, PROPERTY_TYPE_LABELS, STATUS_LABELS } from '../labels';

interface PropertyCardProps {
  property: Property;
  /** Las primeras tarjetas cargan la foto sin esperar (mejor primera impresión). */
  priority?: boolean;
}

/** Tarjeta del catálogo: foto, precio y datos clave para decidir si abrir la ficha. */
export function PropertyCard({ property: p, priority = false }: PropertyCardProps) {
  const cover = p.images[0];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-linea transition-shadow hover:shadow-[0_8px_24px_rgb(31_59_45/0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-montana-100">
        {cover && (
          <img
            src={cover.url}
            alt={cover.alt}
            width={1200}
            height={800}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge tone={p.operation}>{OPERATION_LABELS[p.operation]}</Badge>
          {p.type !== 'apartamento' && <Badge>{PROPERTY_TYPE_LABELS[p.type]}</Badge>}
          {p.status !== 'disponible' && <Badge tone="alerta">{STATUS_LABELS[p.status]}</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-display text-2xl font-bold text-ladrillo">
          {formatCOP(p.price)}
          {p.operation === 'arriendo' && (
            <span className="text-base font-normal text-tierra"> /mes</span>
          )}
        </p>

        <div>
          <h3 className="text-xl leading-snug">
            {/* El enlace cubre toda la tarjeta (after:inset-0) */}
            <Link
              to={`/inmuebles/${p.slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {p.title}
            </Link>
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-tierra">
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-montana" />
            {p.location.neighborhood}, {p.location.commune}
          </p>
        </div>

        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-linea pt-3 text-sm text-tierra">
          <li className="flex items-center gap-1.5">
            <BedDouble aria-hidden="true" className="size-4 text-montana" />
            {plural(p.bedrooms, 'habitación', 'habitaciones')}
          </li>
          <li className="flex items-center gap-1.5">
            <Bath aria-hidden="true" className="size-4 text-montana" />
            {plural(p.bathrooms, 'baño', 'baños')}
          </li>
          <li className="flex items-center gap-1.5">
            <Ruler aria-hidden="true" className="size-4 text-montana" />
            {formatArea(p.areaM2)}
          </li>
          {p.parkingSpots > 0 && (
            <li className="flex items-center gap-1.5">
              <Car aria-hidden="true" className="size-4 text-montana" />
              {plural(p.parkingSpots, 'parqueadero', 'parqueaderos')}
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}
