import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp';

/** Botón flotante solo en móvil: el contacto queda a un toque mientras se navega. */
export function WhatsAppFloatingButton() {
  return (
    <aside aria-label="Contacto rápido">
      <a
        href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-guayacan text-bosque-900 shadow-[0_6px_20px_rgb(31_59_45/0.35)] md:hidden"
      >
        <MessageCircle aria-hidden="true" className="size-7" />
      </a>
    </aside>
  );
}
