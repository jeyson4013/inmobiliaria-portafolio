import { ApiError, type ApiErrorCode } from './apiError';

type QueryValue = string | number | boolean | null | undefined;

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  /** Solo parámetros no sensibles: nunca datos personales en la URL. */
  query?: Record<string, QueryValue>;
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export interface HttpClient {
  /** Devuelve el JSON como `unknown`: cada servicio lo valida con zod. */
  request(path: string, options?: RequestOptions): Promise<unknown>;
}

function buildUrl(baseUrl: string, path: string, query?: Record<string, QueryValue>): string {
  const url = new URL(`${baseUrl.replace(/\/$/, '')}${path}`);
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });
  return url.toString();
}

function codeFromStatus(status: number): ApiErrorCode {
  if (status === 400) return 'BAD_REQUEST';
  if (status === 401) return 'UNAUTHORIZED';
  if (status === 403) return 'FORBIDDEN';
  if (status === 404) return 'NOT_FOUND';
  if (status === 409) return 'CONFLICT';
  if (status === 422) return 'VALIDATION';
  if (status === 429) return 'RATE_LIMITED';
  if (status >= 500) return 'SERVER';
  return 'UNKNOWN';
}

async function toApiError(response: Response): Promise<ApiError> {
  const retryAfter = Number(response.headers.get('Retry-After'));
  const payload: unknown = await response.json().catch(() => null);
  const fieldErrors =
    payload && typeof payload === 'object' && 'field_errors' in payload
      ? (payload.field_errors as Record<string, string[]>)
      : undefined;
  return new ApiError(codeFromStatus(response.status), `HTTP ${response.status}`, {
    status: response.status,
    fieldErrors,
    retryAfterSeconds: Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : undefined,
  });
}

export function createHttpClient(baseUrl: string, defaultTimeoutMs = 10_000): HttpClient {
  return {
    async request(path, options = {}) {
      const timeout = AbortSignal.timeout(options.timeoutMs ?? defaultTimeoutMs);
      const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;

      let response: Response;
      try {
        response = await fetch(buildUrl(baseUrl, path, options.query), {
          method: options.method ?? 'GET',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: options.body === undefined ? undefined : JSON.stringify(options.body),
          // Envía la cookie HttpOnly del refresh token (ver docs/02-reglas-seguridad.md).
          credentials: 'include',
          signal,
        });
      } catch (error) {
        const isTimeout = error instanceof DOMException && error.name === 'TimeoutError';
        throw new ApiError(isTimeout ? 'TIMEOUT' : 'NETWORK', 'Fallo de red');
      }

      if (!response.ok) throw await toApiError(response);
      if (response.status === 204) return null;
      return response.json().catch(() => {
        throw new ApiError('INVALID_RESPONSE', 'JSON inválido');
      });
    },
  };
}
