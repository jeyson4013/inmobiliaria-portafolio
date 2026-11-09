import {
  Bath,
  BedDouble,
  Building,
  CalendarDays,
  Car,
  Layers,
  Ruler,
  type LucideIcon,
} from 'lucide-react';
import type { Property } from '@/types/property';
import { formatArea } from '@/utils/format';

interface Fact {
  icon: LucideIcon;
  label: string;
  value: string;
}

/** Datos clave que el comprador compara entre inmuebles. */
export function PropertyHighlights({ property: p }: { property: Property }) {
  const facts: Fact[] = [
    { icon: Ruler, label: 'Área', value: formatArea(p.areaM2) },
    { icon: BedDouble, label: 'Habitaciones', value: String(p.bedrooms) },
    { icon: Bath, label: 'Baños', value: String(p.bathrooms) },
    { icon: Car, label: 'Parqueaderos', value: String(p.parkingSpots) },
    { icon: Building, label: 'Estrato', value: String(p.stratum) },
  ];
  if (p.floor !== undefined) facts.push({ icon: Layers, label: 'Piso', value: String(p.floor) });
  if (p.yearBuilt !== undefined)
    facts.push({ icon: CalendarDays, label: 'Año', value: String(p.yearBuilt) });

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {facts.map(({ icon: Icon, label, value }) => (
        <div key={label} className="rounded-xl bg-white p-4 ring-1 ring-linea">
          <dt className="flex items-center gap-2 text-sm text-tierra">
            <Icon aria-hidden="true" className="size-5 shrink-0 text-montana" />
            {label}
          </dt>
          <dd className="mt-1 font-display text-lg font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
