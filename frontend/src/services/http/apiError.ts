export type ApiErrorCode =
  | 'NETWORK'
  | 'TIMEOUT'
  | 'BAD_REQUEST'
  | 'VALIDATION'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'SERVER'
  | 'INVALID_RESPONSE'
  | 'UNKNOWN';

export type FieldErrors = Record<string, string[] | undefined>;

interface ApiErrorOptions {
  status?: number;
  fieldErrors?: FieldErrors;
  retryAfterSeconds?: number;
}

/** Error único y tipado para toda la app (mock y API real lanzan lo mismo). */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;
  readonly fieldErrors?: FieldErrors;
  readonly retryAfterSeconds?: number;

  constructor(code: ApiErrorCode, message: string, options: ApiErrorOptions = {}) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = options.status;
    this.fieldErrors = options.fieldErrors;
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

const USER_MESSAGES: Record<ApiErrorCode, string> = {
  NETWORK: 'No hay conexión. Revisa tu internet e inténtalo de nuevo.',
  TIMEOUT: 'La solicitud tardó demasiado. Inténtalo de nuevo.',
  BAD_REQUEST: 'La solicitud no es válida.',
  VALIDATION: 'Revisa los datos ingresados.',
  UNAUTHORIZED: 'Tu sesión expiró. Inicia sesión de nuevo.',
  FORBIDDEN: 'No tienes permiso para realizar esta acción.',
  NOT_FOUND: 'No encontramos lo que buscas.',
  CONFLICT: 'La información entra en conflicto con un registro existente.',
  RATE_LIMITED: 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
  SERVER: 'Tuvimos un problema. Inténtalo en unos minutos.',
  INVALID_RESPONSE: 'Recibimos una respuesta inesperada. Inténtalo de nuevo.',
  UNKNOWN: 'Ocurrió un error inesperado.',
};

/** Mensaje seguro para mostrar al usuario (nunca exponemos detalles técnicos). */
export function getUserMessage(error: unknown): string {
  return isApiError(error) ? USER_MESSAGES[error.code] : USER_MESSAGES.UNKNOWN;
}
