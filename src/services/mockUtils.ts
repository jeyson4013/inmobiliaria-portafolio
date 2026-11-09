import { env } from '@/config/env';
import { ApiError } from './http/apiError';

/** Simula latencia de red para que la UI muestre estados de carga reales. */
export function simulateLatency(minMs = 300, maxMs = 800): Promise<void> {
  const ms = Math.round(minMs + Math.random() * (maxMs - minMs));
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Lanza un error de servidor según VITE_MOCK_ERROR_RATE para probar estados de error. */
export function maybeFail(): void {
  if (env.mockErrorRate > 0 && Math.random() < env.mockErrorRate) {
    throw new ApiError('SERVER', 'Error simulado del mock', { status: 500 });
  }
}

/** Copia profunda: evita que la UI mute el "estado del servidor" simulado. */
export function clone<T>(value: T): T {
  return structuredClone(value);
}
