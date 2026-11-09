import { Check } from 'lucide-react';
import type { Amenity } from '@/types/property';
import { AMENITY_LABELS } from '../../labels';

export function PropertyAmenities({ amenities }: { amenities: Amenity[] }) {
  if (amenities.length === 0) return null;
  return (
    <section aria-labelledby="titulo-amenidades">
      <h2 id="titulo-amenidades" className="text-2xl">
        Lo que incluye
      </h2>
      <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {amenities.map((a) => (
          <li key={a} className="flex items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-montana-100">
              <Check aria-hidden="true" className="size-4 text-montana" />
            </span>
            {AMENITY_LABELS[a]}
          </li>
        ))}
      </ul>
    </section>
  );
}
