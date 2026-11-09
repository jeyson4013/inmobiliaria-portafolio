/**
 * Datos de la marca y canales de contacto. Un solo lugar para cambiarlos.
 * TODO(usuario): reemplazar nombre, correo, teléfono y dirección por los reales.
 */
const raw: Partial<ImportMetaEnv> = import.meta.env ?? {};

/** Solo dígitos, con indicativo de país (57 = Colombia). */
const whatsappNumber = (raw.VITE_WHATSAPP_NUMBER ?? '573000000000').replace(/\D/g, '');

export const site = {
  name: 'Inmobiliaria Medellín',
  tagline: 'Apartamentos en venta y arriendo en Medellín',
  city: 'Medellín, Antioquia',
  email: 'contacto@inmobiliariamedellin.co',
  whatsappNumber,
  /** Teléfono para mostrar (formato legible). */
  phoneDisplay: `+${whatsappNumber.slice(0, 2)} ${whatsappNumber.slice(2, 5)} ${whatsappNumber.slice(5, 8)} ${whatsappNumber.slice(8)}`,
  schedule: 'Lunes a sábado, 8:00 a. m. – 6:00 p. m.',
  /** URL pública del sitio (canonical, SEO). En local usa el origen actual. */
  url: (raw.VITE_SITE_URL ?? (typeof window === 'undefined' ? '' : window.location.origin)).replace(
    /\/$/,
    '',
  ),
} as const;
