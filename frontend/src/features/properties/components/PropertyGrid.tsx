import type { Property } from '@/types/property';
import { cn } from '@/utils/cn';
import { PropertyCard } from './PropertyCard';
import { PropertyCardSkeleton } from './PropertyCardSkeleton';

interface PropertyGridProps {
  properties?: Property[];
  loading?: boolean;
  skeletonCount?: number;
  className?: string;
}

/** 1 columna en celular, 2 en tablet, 3 en escritorio (según el contenedor). */
export function PropertyGrid({
  properties = [],
  loading = false,
  skeletonCount = 6,
  className,
}: PropertyGridProps) {
  const showSkeleton = loading && properties.length === 0;
  return (
    <div
      aria-busy={loading}
      className={cn(
        'grid gap-5 sm:grid-cols-2 sm:gap-6',
        loading && properties.length > 0 && 'opacity-60',
        className,
      )}
    >
      {showSkeleton
        ? Array.from({ length: skeletonCount }, (_, i) => <PropertyCardSkeleton key={i} />)
        : properties.map((p, i) => <PropertyCard key={p.id} property={p} priority={i < 2} />)}
    </div>
  );
}
