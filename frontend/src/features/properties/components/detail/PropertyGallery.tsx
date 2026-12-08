import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PropertyImage } from '@/types/property';
import { cn } from '@/utils/cn';

/**
 * Móvil: carrusel deslizable con el dedo (scroll-snap nativo, sin librerías).
 * Escritorio: foto grande + miniaturas. Teclado: flechas izquierda/derecha.
 */
export function PropertyGallery({ images }: { images: PropertyImage[] }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const total = images.length;
  if (total === 0) return null;

  const goTo = (index: number) => {
    const next = (index + total) % total;
    setActive(next);
    const track = trackRef.current;
    track?.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <section aria-label="Fotos del inmueble" className="flex flex-col gap-3">
      <div
        className="relative overflow-hidden rounded-2xl bg-montana-100"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(active + 1);
          if (e.key === 'ArrowLeft') goTo(active - 1);
        }}
      >
        <div
          ref={trackRef}
          onScroll={onScroll}
          tabIndex={0}
          aria-label={`Foto ${active + 1} de ${total}. Usa las flechas para cambiar.`}
          className="flex aspect-[4/3] snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto sm:aspect-[16/10] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <img
              key={img.url}
              src={img.url}
              alt={img.alt}
              width={1200}
              height={800}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="size-full shrink-0 snap-center object-cover"
            />
          ))}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-bosque shadow sm:grid"
            >
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Foto siguiente"
              className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-bosque shadow sm:grid"
            >
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
            <p className="absolute right-3 bottom-3 rounded-full bg-bosque-900/80 px-3 py-1 text-sm font-bold text-white">
              {active + 1} / {total}
            </p>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="hidden grid-cols-4 gap-3 sm:grid">
          {images.map((img, i) => (
            <button
              key={img.url}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === active}
              className={cn(
                'aspect-[4/3] overflow-hidden rounded-xl ring-offset-2 transition',
                i === active ? 'ring-3 ring-guayacan' : 'opacity-80 hover:opacity-100',
              )}
            >
              <img src={img.url} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
