/**
 * Lectura tipada y centralizada de variables de entorno.
 * Recordatorio de seguridad: todo lo que empieza por VITE_ es PÚBLICO. Nunca poner secretos.
 */
const raw: Partial<ImportMetaEnv> = import.meta.env ?? {};

function parseRate(value: string | undefined): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 1 ? n : 0;
}

export const env = {
  /** Por defecto usamos datos simulados hasta que exista la API en Python. */
  useMock: raw.VITE_USE_MOCK !== 'false',
  apiBaseUrl: raw.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1',
  /** Probabilidad (0–1) de error simulado en el mock, para probar estados de error en la UI. */
  mockErrorRate: parseRate(raw.VITE_MOCK_ERROR_RATE),
  /** Key pública RESTRINGIDA por dominio y API en Google Cloud (ver docs/02). */
  googleMapsApiKey: raw.VITE_GOOGLE_MAPS_API_KEY?.trim() ?? '',
  googleMapsMapId: raw.VITE_GOOGLE_MAPS_MAP_ID?.trim() ?? '',
} as const;
