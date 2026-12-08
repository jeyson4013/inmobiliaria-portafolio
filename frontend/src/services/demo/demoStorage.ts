import type { z } from 'zod';

/**
 * ÚNICO acceso a localStorage de la app. EXCEPCIÓN documentada en docs/02: solo para el MODO DEMO.
 * En producción (VITE_USE_MOCK=false) no se instancia ningún servicio que lo use.
 * Claves versionadas: al cambiar el formato se sube la versión y los datos viejos se ignoran.
 */
export const DEMO_STORAGE_PREFIX = 'inmo-demo:';
const VERSION = 'v1';

/** Si localStorage no está disponible (modo privado estricto), la demo funciona en memoria. */
const memoryFallback = new Map<string, string>();

function storage(): Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> {
  try {
    const ls = window.localStorage;
    const probe = `${DEMO_STORAGE_PREFIX}probe`;
    ls.setItem(probe, '1');
    ls.removeItem(probe);
    return ls;
  } catch {
    return {
      getItem: (k) => memoryFallback.get(k) ?? null,
      setItem: (k, v) => void memoryFallback.set(k, v),
      removeItem: (k) => void memoryFallback.delete(k),
    };
  }
}

const fullKey = (key: string) => `${DEMO_STORAGE_PREFIX}${VERSION}:${key}`;

/** Lee y VALIDA con zod: datos corruptos o manipulados → null (quien llama vuelve a sembrar). */
export function readDemo<T>(key: string, schema: z.ZodType<T>): T | null {
  const raw = storage().getItem(fullKey(key));
  if (raw === null) return null;
  try {
    const parsed = schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function writeDemo(key: string, value: unknown): void {
  storage().setItem(fullKey(key), JSON.stringify(value));
}

export function removeDemo(key: string): void {
  storage().removeItem(fullKey(key));
}

/** "Reiniciar demo": borra TODAS las claves de la demo (de cualquier versión). */
export function clearAllDemo(): void {
  memoryFallback.clear();
  try {
    const ls = window.localStorage;
    Object.keys(ls)
      .filter((k) => k.startsWith(DEMO_STORAGE_PREFIX))
      .forEach((k) => ls.removeItem(k));
  } catch {
    // Sin localStorage: ya se limpió la memoria.
  }
}
