import { MessageCircle } from 'lucide-react';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp';

interface WhatsAppButtonProps {
  /** Mensaje prellenado; en una ficha incluye el inmueble para dar contexto al asesor. */
  message?: string;
  label?: string;
  size?: 'md' | 'lg';
  /** contact (amarillo) = acción principal; outline = acción secundaria. */
  variant?: 'contact' | 'outline';
  className?: string;
}

/** CTA principal de conversión: abre WhatsApp con un mensaje listo para enviar. */
export function WhatsAppButton({
  message = DEFAULT_WHATSAPP_MESSAGE,
  label = 'Escríbenos por WhatsApp',
  size = 'md',
  variant = 'contact',
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses({ variant, size, className })}
    >
      <MessageCircle aria-hidden="true" className="size-5" />
      {label}
    </a>
  );
}
