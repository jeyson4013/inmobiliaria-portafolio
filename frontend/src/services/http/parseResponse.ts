import type { z } from 'zod';
import { ApiError } from './apiError';

/** Valida la respuesta del servidor: si no cumple el contrato, se rechaza (no se "confía"). */
export function parseResponse<S extends z.ZodType>(schema: S, data: unknown): z.output<S> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ApiError('INVALID_RESPONSE', 'La respuesta no cumple el contrato esperado');
  }
  return result.data;
}
