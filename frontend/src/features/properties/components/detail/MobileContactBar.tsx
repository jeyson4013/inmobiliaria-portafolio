import { WhatsAppButton } from '@/features/leads/components/WhatsAppButton';
import type { Property } from '@/types/property';
import { buildPropertyMessage } from '@/utils/whatsapp';
import { PriceTag } from './PriceTag';

/** Barra fija inferior en celular/tablet: precio + contacto siempre a un toque. */
export function MobileContactBar({ property, url }: { property: Property; url: string }) {
  return (
    <aside
      aria-label="Precio y contacto rápido"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-linea bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div className="min-w-0">
          <PriceTag property={property} compact />
        </div>
        <WhatsAppButton label="Escribir" message={buildPropertyMessage(property.title, url)} />
      </div>
    </aside>
  );
}
