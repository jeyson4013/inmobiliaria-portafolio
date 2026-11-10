import { z } from 'zod';
import type { AuthSession, LoginInput, RegisterInput, User } from '@/types/auth';
import { ApiError } from '../http/apiError';
import { mutateDemoDb } from '../demo/demoDb';
import {
  recordAttempt,
  recordFailure,
  recordSuccess,
  retryAfterSeconds,
} from '../demo/loginThrottle';
import { sha256, toUserDto, type MockBackend } from '../demo/mockBackend';
import { getDummyHash, hashPassword, verifyPassword } from '../demo/passwordHash';
import { maybeFail, simulateLatency } from '../mockUtils';
import type { AuthSessionDto } from './auth.dto';
import { toAuthSession, toUser } from './auth.mapper';
import { loginInputSchema, registerInputSchema } from './auth.schema';
import type { IAuthService } from './auth.service';
import type { TokenStore } from './tokenStore';

/** Registro: 5 cuentas por hora por navegador (anti-abuso, como los leads). */
const REGISTER_LIMIT = { max: 5, windowMs: 60 * 60_000, key: 'register:navegador-demo' };

function validationError(error: z.ZodError): ApiError {
  return new ApiError('VALIDATION', 'Datos inválidos', {
    status: 422,
    fieldErrors: z.flattenError(error).fieldErrors,
  });
}

function rateLimited(seconds: number): ApiError {
  return new ApiError('RATE_LIMITED', 'Demasiados intentos', {
    status: 429,
    retryAfterSeconds: seconds,
  });
}

/** Mismo error para correo inexistente y contraseña errada: no se revela qué cuentas existen. */
const invalidCredentials = () =>
  new ApiError('UNAUTHORIZED', 'Credenciales inválidas', { status: 401 });

/** Simula los endpoints /auth/* del backend FastAPI sobre la base de la demo. */
export class MockAuthService implements IAuthService {
  private readonly backend: MockBackend;
  private readonly tokens: TokenStore;

  constructor(backend: MockBackend, tokens: TokenStore) {
    this.backend = backend;
    this.tokens = tokens;
  }

  async register(input: RegisterInput): Promise<AuthSession> {
    await simulateLatency();
    maybeFail();
    const parsed = registerInputSchema.safeParse(input);
    if (!parsed.success) throw validationError(parsed.error);
    const data = parsed.data;

    await this.backend.ready();
    const now = this.backend.now();
    const emailInUse = () => new ApiError('CONFLICT', 'Correo en uso', { status: 409 });

    // 1) Rate limit y duplicado ANTES del hash: PBKDF2 (600k) no se calcula para peticiones
    //    rechazadas (en FastAPI, slowapi va antes del handler). Los errores se DEVUELVEN (no se
    //    lanzan) para que el intento quede guardado aunque falle.
    const rejected = mutateDemoDb((db): ApiError | null => {
      const record = (db.throttle[REGISTER_LIMIT.key] ??= {
        attempts: [],
        failures: 0,
        locked_until: null,
      });
      record.attempts = record.attempts.filter((t) => now - t < REGISTER_LIMIT.windowMs);
      if (record.attempts.length >= REGISTER_LIMIT.max) {
        const oldest = record.attempts[0] ?? now;
        return rateLimited(Math.ceil((REGISTER_LIMIT.windowMs - (now - oldest)) / 1000));
      }
      record.attempts.push(now);
      return db.users.some((u) => u.email === data.email) ? emailInUse() : null;
    });
    if (rejected) throw rejected;

    // 2) Trabajo costoso solo para peticiones aceptadas.
    const passwordHash = await hashPassword(data.password);
    const prepared = await this.backend.prepareTokens();

    const result = mutateDemoDb((db): AuthSessionDto | ApiError => {
      // Se vuelve a comprobar: otra petición pudo registrar el correo mientras se calculaba el hash.
      if (db.users.some((u) => u.email === data.email)) return emailInUse();
      const user = {
        id: crypto.randomUUID(),
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        role: 'user' as const, // El registro público NUNCA crea administradores.
        created_at: new Date(now).toISOString(),
        password_hash: passwordHash,
      };
      db.users.push(user);
      return this.backend.commitSession(db, user, prepared);
    });
    if (result instanceof ApiError) throw result;
    this.tokens.set(result.access_token);
    return toAuthSession(result);
  }

  async login(input: LoginInput): Promise<AuthSession> {
    await simulateLatency();
    maybeFail();
    const parsed = loginInputSchema.safeParse(input);
    if (!parsed.success) throw validationError(parsed.error);
    const { email, password } = parsed.data;

    await this.backend.ready();
    const startedAt = this.backend.now();

    // 1) Rate limit / bloqueo ANTES de verificar la contraseña (no se gasta CPU ni se da pista).
    const user = mutateDemoDb((db) => {
      const wait = retryAfterSeconds(db.throttle, email, startedAt);
      if (wait !== null) throw rateLimited(wait);
      recordAttempt(db.throttle, email, startedAt);
      return db.users.find((u) => u.email === email);
    });

    // 2) Verificación con el mismo costo exista o no la cuenta (hash de relleno).
    const valid = await verifyPassword(password, user?.password_hash ?? (await getDummyHash()));
    const prepared = valid && user ? await this.backend.prepareTokens() : null;

    const now = this.backend.now();
    const actor = { id: user?.id ?? null, role: user?.role ?? null, email };
    const dto = mutateDemoDb((db) => {
      if (!user || !prepared) {
        this.backend.audit(db, 'auth.login_failed', actor);
        const lockedMinutes = recordFailure(db.throttle, email, now);
        if (lockedMinutes) {
          this.backend.audit(db, 'auth.locked', actor, `Bloqueo de ${lockedMinutes} min`);
        }
        return null;
      }
      recordSuccess(db.throttle, email);
      if (user.role === 'admin') this.backend.audit(db, 'auth.login', actor);
      return this.backend.commitSession(db, user, prepared);
    });

    if (!dto) throw invalidCredentials();
    this.tokens.set(dto.access_token);
    return toAuthSession(dto);
  }

  async refresh(): Promise<AuthSession> {
    await this.backend.ready();
    const cookie = this.backend.readRefreshCookie();
    if (!cookie) throw new ApiError('UNAUTHORIZED', 'Sin sesión', { status: 401 });
    const cookieHash = await sha256(cookie);
    const prepared = await this.backend.prepareTokens();
    const now = this.backend.now();

    const dto = mutateDemoDb((db) => {
      const current = db.refresh_tokens.find((t) => t.token_hash === cookieHash);
      if (!current || current.expires_at <= now) return null;
      if (current.revoked_at !== null) {
        // Reutilización de un refresh ya rotado = posible robo: se cierran TODAS las sesiones del usuario.
        for (const token of db.refresh_tokens) {
          if (token.user_id === current.user_id) token.revoked_at ??= now;
        }
        this.backend.revokeAllAccessTokensOf(current.user_id);
        return null;
      }
      const user = db.users.find((u) => u.id === current.user_id);
      if (!user) return null;
      current.revoked_at = now; // Rotación: el refresh usado deja de servir.
      return this.backend.commitSession(db, user, prepared);
    });

    if (!dto) {
      this.backend.clearRefreshCookie();
      this.tokens.clear();
      throw new ApiError('UNAUTHORIZED', 'Sesión vencida', { status: 401 });
    }
    this.tokens.set(dto.access_token);
    return toAuthSession(dto);
  }

  async logout(): Promise<void> {
    await simulateLatency(150, 300);
    await this.backend.ready();
    const cookie = this.backend.readRefreshCookie();
    const cookieHash = cookie ? await sha256(cookie) : null;
    const accessToken = this.tokens.get();
    const now = this.backend.now();

    mutateDemoDb((db) => {
      const current = db.refresh_tokens.find((t) => t.token_hash === cookieHash);
      if (current) current.revoked_at ??= now;
      const user = db.users.find((u) => u.id === current?.user_id);
      if (user?.role === 'admin') {
        this.backend.audit(db, 'auth.logout', { id: user.id, role: user.role, email: user.email });
      }
    });
    this.backend.revokeAccessToken(accessToken);
    this.backend.clearRefreshCookie();
    this.tokens.clear();
  }

  async me(): Promise<User> {
    await simulateLatency(100, 200);
    await this.backend.ready();
    return toUser(toUserDto(this.backend.authenticate(this.tokens.get())));
  }
}
