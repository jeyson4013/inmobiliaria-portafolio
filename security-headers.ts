/**
 * Cabeceras de seguridad HTTP: FUENTE ÚNICA (ver docs/02-reglas-seguridad.md).
 * - `npm run preview` las aplica para probarlas localmente.
 * - `npm run build` genera `dist/_headers` (formato Netlify / Cloudflare Pages).
 * Al conectar la API en Python, agregar su dominio a `connect-src`.
 */
const GOOGLE_MAPS = [
  'https://*.googleapis.com',
  'https://*.gstatic.com',
  'https://*.google.com',
  'https://*.ggpht.com',
  'https://*.googleusercontent.com',
];

// Fotos de ejemplo del mock. TODO(producción): reemplazar por el dominio real de las fotos (CDN).
const PROPERTY_IMAGES = ['https://picsum.photos', 'https://fastly.picsum.photos'];

const csp: Record<string, string[]> = {
  'default-src': ["'self'"],
  // Sin 'unsafe-inline' en scripts: la app no usa scripts en línea (más protección contra XSS).
  // 'unsafe-eval' y blob: los exige Google Maps según su guía oficial de CSP.
  'script-src': ["'self'", "'unsafe-eval'", 'blob:', ...GOOGLE_MAPS],
  'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
  'img-src': ["'self'", 'data:', 'blob:', ...GOOGLE_MAPS, ...PROPERTY_IMAGES],
  'font-src': ["'self'", 'https://fonts.gstatic.com'],
  'connect-src': ["'self'", 'data:', 'blob:', ...GOOGLE_MAPS],
  'frame-src': ['https://*.google.com'],
  'worker-src': ['blob:'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"],
  'upgrade-insecure-requests': [],
};

export const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': Object.entries(csp)
    .map(([directive, values]) => [directive, ...values].join(' '))
    .join('; '),
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
};

/** Formato `_headers` de Netlify / Cloudflare Pages. */
export function toHeadersFile(): string {
  const lines = Object.entries(securityHeaders).map(([k, v]) => `  ${k}: ${v}`);
  return [
    '# Generado por security-headers.ts. No editar a mano.',
    '/*',
    ...lines,
    '',
    '# Archivos con hash: caché larga (rendimiento)',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n');
}
