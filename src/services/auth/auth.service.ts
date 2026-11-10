import type { AuthSession, LoginInput, RegisterInput, User } from '@/types/auth';

/** Contrato de autenticación (mock hoy, API FastAPI mañana). Ver endpoints en auth.dto.ts. */
export interface IAuthService {
  /** Crea SIEMPRE un `user` (nunca admin) e inicia sesión. 409 si el correo ya existe. */
  register(input: RegisterInput): Promise<AuthSession>;
  /** 401 genérico si falla (no revela si el correo existe); 429 con espera si hay demasiados intentos. */
  login(input: LoginInput): Promise<AuthSession>;
  /** Restaura o renueva la sesión con la cookie de refresh (la rota en cada uso). 401 si no hay sesión. */
  refresh(): Promise<AuthSession>;
  /** Revoca el refresh token en el servidor y borra el access token de la memoria. */
  logout(): Promise<void>;
  me(): Promise<User>;
}
