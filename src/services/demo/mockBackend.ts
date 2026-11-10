import type { AuditAction, UserRole } from '@/types/auth';
import { maskEmail } from '@/utils/privacy';
import type { AuditLogEntryDto, AuthSessionDto, UserDto } from '../auth/auth.dto';
import { ApiError } from '../http/apiError';
import { ensureDemoDb, type DemoDb, readDemoDb, type UserRecord } from './demoDb';
import { z } from 'zod';
import { readDemo, removeDemo, writeDemo } from './demoStorage';
import { getDummyHash } from './passwordHash';

/** Vida de los tokens (docs/02): access ≈15 min, refresh 7 días con rotación. */
export const ACCESS_TOKEN_TTL_MS = 15 * 60_000;
export const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60_000;
const AUDIT_LOG_MAX = 500;

/** Hace las veces de la cookie HttpOnly del refresh token (en producción JS no puede leerla). */
const REFRESH_COOKIE_KEY = 'refresh_cookie';

function randomToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/[+/=]/g, (c) =>
    c === '+' ? '-' : c === '/' ? '_' : '',
  );
}

/** Lo que el servidor devuelve de un usuario: NUNCA el hash de la contraseña. */
export function toUserDto(user: UserRecord): UserDto {
  return {
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    created_at: user.created_at,
  };
}

export async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export interface PreparedTokens {
  accessToken: string;
  refreshToken: string;
  refreshHash: string;
}

export interface MockBackendOptions {
  /** Reloj inyectable: las pruebas avanzan el tiempo sin esperar. */
  now?: () => number;
}

/**
 * "Servidor" simulado del modo demo. Concentra lo que en FastAPI serán dependencias:
 * autenticación del access token (401), autorización por rol (403), sesiones y bitácora.
 */
export class MockBackend {
  readonly now: () => number;
  /** Access tokens emitidos (en el backend real serán JWT firmados; aquí, opacos en memoria). */
  private readonly accessTokens = new Map<string, { userId: string; expiresAt: number }>();

  constructor(options: MockBackendOptions = {}) {
    this.now = options.now ?? (() => Date.now());
  }

  /** Base sembrada + hash de relleno precalculado (el primer login con un correo inexistente no tarda más). */
  async ready(): Promise<void> {
    await Promise.all([ensureDemoDb(this.now()), getDummyHash()]);
  }

  /** Equivale a `Depends(get_current_user)`: sin token válido → 401. */
  authenticate(accessToken: string | null): UserRecord {
    const entry = accessToken ? this.accessTokens.get(accessToken) : undefined;
    if (!entry || entry.expiresAt <= this.now()) {
      throw new ApiError('UNAUTHORIZED', 'Token ausente o vencido', { status: 401 });
    }
    const user = readDemoDb().users.find((u) => u.id === entry.userId);
    if (!user) throw new ApiError('UNAUTHORIZED', 'Usuario inexistente', { status: 401 });
    return user;
  }

  /** Equivale a `Depends(require_role("admin"))`: token válido pero sin el rol → 403. */
  authorize(accessToken: string | null, role: UserRole): UserRecord {
    const user = this.authenticate(accessToken);
    if (user.role !== role) {
      throw new ApiError('FORBIDDEN', 'Rol insuficiente', { status: 403 });
    }
    return user;
  }

  /** Paso asíncrono (fuera de `mutateDemoDb`): genera los tokens y el hash del refresh. */
  async prepareTokens(): Promise<PreparedTokens> {
    const refreshToken = randomToken();
    return { accessToken: randomToken(), refreshToken, refreshHash: await sha256(refreshToken) };
  }

  /** Paso síncrono (dentro de `mutateDemoDb`): registra la sesión y "pone la cookie". */
  commitSession(db: DemoDb, user: UserRecord, tokens: PreparedTokens): AuthSessionDto {
    const now = this.now();
    const expiresAt = now + ACCESS_TOKEN_TTL_MS;
    this.accessTokens.set(tokens.accessToken, { userId: user.id, expiresAt });
    // Limpieza: solo los VENCIDOS. Los revocados se conservan hasta su vencimiento para seguir
    // detectando la reutilización de un token robado (si se borraran, el robo pasaría inadvertido).
    db.refresh_tokens = db.refresh_tokens.filter((t) => t.expires_at > now);
    db.refresh_tokens.push({
      token_hash: tokens.refreshHash,
      user_id: user.id,
      expires_at: now + REFRESH_TOKEN_TTL_MS,
      revoked_at: null,
    });
    writeDemo(REFRESH_COOKIE_KEY, tokens.refreshToken);
    const accessToken = tokens.accessToken;
    return {
      access_token: accessToken,
      token_type: 'bearer',
      expires_at: new Date(expiresAt).toISOString(),
      user: toUserDto(user),
    };
  }

  readRefreshCookie(): string | null {
    return readDemo(REFRESH_COOKIE_KEY, z.string().min(1).max(200));
  }

  clearRefreshCookie(): void {
    removeDemo(REFRESH_COOKIE_KEY);
  }

  revokeAccessToken(accessToken: string | null): void {
    if (accessToken) this.accessTokens.delete(accessToken);
  }

  revokeAllAccessTokensOf(userId: string): void {
    for (const [token, entry] of this.accessTokens) {
      if (entry.userId === userId) this.accessTokens.delete(token);
    }
  }

  forgetAllAccessTokens(): void {
    this.accessTokens.clear();
  }

  /** Bitácora: quién, qué, cuándo. Correo completo solo para admins (personal); enmascarado el resto. */
  audit(
    db: DemoDb,
    action: AuditAction,
    actor: { id: string | null; role: UserRole | null; email: string },
    detail?: string,
  ): void {
    const entry: AuditLogEntryDto = {
      id: crypto.randomUUID(),
      action,
      actor_id: actor.id,
      actor_role: actor.role,
      actor_email: actor.role === 'admin' ? actor.email : maskEmail(actor.email),
      detail: detail ?? null,
      created_at: new Date(this.now()).toISOString(),
    };
    db.audit_log.unshift(entry);
    db.audit_log.length = Math.min(db.audit_log.length, AUDIT_LOG_MAX);
  }
}
