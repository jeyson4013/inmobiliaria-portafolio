/**
 * Lectura tipada y centralizada de variables de entorno.
 * Recordatorio de seguridad: todo lo que empieza por VITE_ es PÚBLICO. Nunca poner secretos.
 */
const raw: Partial<ImportMetaEnv> = import.meta.env ?? {};

function parseRate(value: string | undefined): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 1 ? n : 0;
}

/**
 * Mock/demo activo. Se lee como `import.meta.env.VITE_USE_MOCK` (literal) a propósito: Vite lo
 * reemplaza en el build y, con VITE_USE_MOCK=false, el código y las credenciales de la demo se
 * ELIMINAN del bundle de producción (verificado en la bitácora de la Fase 8).
 */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export const env = {
  /** Por defecto usamos datos simulados hasta que exista la API en Python. */
  useMock: USE_MOCK,
  apiBaseUrl: raw.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1',
  /** Probabilidad (0–1) de error simulado en el mock, para probar estados de error en la UI. */
  mockErrorRate: parseRate(raw.VITE_MOCK_ERROR_RATE),
  /** Key pública RESTRINGIDA por dominio y API en Google Cloud (ver docs/02). */
  googleMapsApiKey: raw.VITE_GOOGLE_MAPS_API_KEY?.trim() ?? '',
  googleMapsMapId: raw.VITE_GOOGLE_MAPS_MAP_ID?.trim() ?? '',
} as const;
