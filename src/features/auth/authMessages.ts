import { getUserMessage, isApiError } from '@/services';

function minutesText(seconds?: number): string {
  const minutes = Math.max(Math.ceil((seconds ?? 60) / 60), 1);
  return `${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
}

/** Mensajes de login: genéricos a propósito (no revelan si el correo existe ni si está bloqueado). */
export function loginErrorMessage(error: unknown): string {
  if (isApiError(error) && error.code === 'UNAUTHORIZED') {
    return 'Correo o contraseña incorrectos.';
  }
  if (isApiError(error) && error.code === 'RATE_LIMITED') {
    return `Demasiados intentos. Por seguridad, espera ${minutesText(error.retryAfterSeconds)} e inténtalo de nuevo.`;
  }
  return getUserMessage(error);
}

export function registerErrorMessage(error: unknown): string {
  if (isApiError(error) && error.code === 'CONFLICT') {
    return 'No pudimos crear la cuenta con ese correo. Si ya tienes una, ingresa con tu contraseña.';
  }
  if (isApiError(error) && error.code === 'RATE_LIMITED') {
    return `Se crearon varias cuentas desde este dispositivo. Intenta de nuevo en ${minutesText(error.retryAfterSeconds)}.`;
  }
  if (isApiError(error) && error.code === 'VALIDATION') return 'Revisa los campos marcados.';
  return getUserMessage(error);
}
