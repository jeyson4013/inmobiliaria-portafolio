import { site } from '@/config/site';

/**
 * Enlace oficial wa.me con mensaje prellenado.
 * El mensaje NO lleva datos personales del usuario: solo contexto del inmueble.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, vi su página y quiero información sobre apartamentos en Medellín.';

/** Mensaje con contexto del inmueble: el asesor sabe de inmediato cuál le interesa. */
export function buildPropertyMessage(
  title: string,
  url: string,
  intent: 'info' | 'visita' = 'info',
): string {
  const ask =
    intent === 'visita'
      ? '¿Puedo agendar una visita? ¿Qué días tienen disponibles?'
      : '¿Sigue disponible? Quiero más información.';
  return `Hola, me interesa "${title}". ${ask}\n${url}`;
}
