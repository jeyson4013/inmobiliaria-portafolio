import { CalendarCheck, Phone } from 'lucide-react';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Badge } from '@/components/ui/Badge';
import { WhatsAppButton } from '@/features/leads/components/WhatsAppButton';
import type { Property } from '@/types/property';
import { buildPropertyMessage } from '@/utils/whatsapp';
import { OPERATION_LABELS, STATUS_LABELS } from '../../labels';
import { PriceTag } from './PriceTag';
import { ShareButton } from './ShareButton';

/** Tarjeta de conversión (escritorio: fija al hacer scroll). */
export function PropertyContactCard({ property: p, url }: { property: Property; url: string }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-white p-6 ring-1 ring-linea">
      <div className="flex flex-wrap gap-2">
        <Badge tone={p.operation}>{OPERATION_LABELS[p.operation]}</Badge>
        {p.status !== 'disponible' && <Badge tone="alerta">{STATUS_LABELS[p.status]}</Badge>}
      </div>
      <PriceTag property={p} />
      <div className="flex flex-col gap-3">
        <WhatsAppButton
          size="lg"
          className="w-full"
          label="Preguntar por WhatsApp"
          message={buildPropertyMessage(p.title, url)}
        />
        <WhatsAppButton
          variant="outline"
          className="w-full"
          label="Agendar una visita"
          message={buildPropertyMessage(p.title, url, 'visita')}
        />
      </div>
      <a
        href="#contacto-inmueble"
        className={buttonClasses({ variant: 'ghost', className: 'w-full' })}
      >
        <Phone aria-hidden="true" className="size-5" />
        Prefiero que me llamen
      </a>
      <p className="flex items-start gap-2 text-sm text-tierra">
        <CalendarCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-montana" />
        Respondemos en horario de oficina. Las visitas se agendan de lunes a sábado.
      </p>
      <ShareButton title={p.title} url={url} />
    </div>
  );
}
