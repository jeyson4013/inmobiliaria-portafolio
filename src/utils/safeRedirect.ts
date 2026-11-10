/** Parámetro de la URL que guarda a dónde volver después de iniciar sesión. */
export const RETURN_PARAM = 'volver';

const MAX_LENGTH = 512;

/**
 * Evita la REDIRECCIÓN ABIERTA: `?volver=` solo acepta rutas internas de este sitio.
 * Válido: empieza con "/", no con "//", no contiene "://", ni barras invertidas
 * (los navegadores tratan "/\evil.com" como "//evil.com") ni caracteres de control.
 * Cualquier otro valor → "/".
 */
export function getSafeRedirect(value: string | null | undefined, fallback = '/'): string {
  if (!value || value.length > MAX_LENGTH) return fallback;
  const isInternal =
    value.startsWith('/') &&
    !value.startsWith('//') &&
    !value.includes('://') &&
    !value.includes('\\') &&
    // eslint-disable-next-line no-control-regex
    !/[\u0000-\u001f\u007f]/.test(value);
  return isInternal ? value : fallback;
}

/** Ruta de login que recuerda la página actual (solo la ruta: nunca datos personales). */
export function loginPathFor(currentPath: string): string {
  const target = getSafeRedirect(currentPath, '');
  return target ? `/ingresar?${RETURN_PARAM}=${encodeURIComponent(target)}` : '/ingresar';
}
