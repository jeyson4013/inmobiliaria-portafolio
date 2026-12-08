import { z } from 'zod';
import { AUDIT_ACTIONS, USER_ROLES } from '@/types/auth';

/**
 * Contrato de la API FastAPI (snake_case). Especificación para el backend:
 *
 * POST /api/v1/auth/register   body RegisterRequestDto         → 201 AuthSessionDto (+ cookie refresh)
 *                               errores: 409 correo en uso, 422 validación, 429 rate limit
 * POST /api/v1/auth/login      body LoginRequestDto            → 200 AuthSessionDto (+ cookie refresh)
 *                               errores: 401 genérico ("correo o contraseña incorrectos"), 429 + Retry-After
 * POST /api/v1/auth/refresh    cookie refresh + X-CSRF-Token    → 200 AuthSessionDto (rota la cookie)
 * POST /api/v1/auth/logout     cookie refresh + X-CSRF-Token    → 204 (revoca el refresh en servidor)
 * GET  /api/v1/auth/me         Authorization: Bearer <access>   → 200 UserDto
 * GET  /api/v1/admin/audit-log?page=&page_size=  (solo admin)   → 200 Paginated<AuditLogEntryDto>; 403 si es user
 *
 * Requisitos para el backend (revisión de seguridad de la Fase 8):
 * - CSRF: /auth/refresh y /auth/logout responden 403 sin `X-CSRF-Token` válido (test obligatorio).
 * - Refresh por familias (`family_id`): reutilizar un token rotado revoca la familia completa. Los
 *   revocados se conservan hasta su `expires_at` para no perder la detección de robo.
 * - Periodo de gracia de 10–30 s: un refresh recién rotado presentado de nuevo (dos pestañas a la
 *   vez) devuelve la misma sesión nueva y NO cuenta como reutilización.
 * - Access JWT sin estado: al detectar robo, invalidarlo con `token_version` en el usuario (o
 *   denylist por `jti`); si no, sigue válido hasta 15 min.
 * - Rate limit (slowapi) ANTES del handler: no calcular Argon2 para peticiones rechazadas.
 * - Si se bloquea la cuenta del admin: alerta por correo y desbloqueo verificado.
 * - Cabecera `X-Robots-Tag: noindex` para /ingresar, /registro, /mi-cuenta y /admin/*.
 */
export const userDtoSchema = z.object({
  id: z.string().min(1).max(64),
  full_name: z.string().max(80),
  email: z.string().max(120),
  phone: z.string().max(20),
  role: z.enum(USER_ROLES),
  created_at: z.string(),
});
export type UserDto = z.infer<typeof userDtoSchema>;

export const authSessionDtoSchema = z.object({
  access_token: z.string().min(1),
  token_type: z.literal('bearer'),
  expires_at: z.string(),
  user: userDtoSchema,
});
export type AuthSessionDto = z.infer<typeof authSessionDtoSchema>;

export interface RegisterRequestDto {
  full_name: string;
  email: string;
  phone: string;
  password: string;
  consent_accepted: true;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export const auditLogEntryDtoSchema = z.object({
  id: z.string().min(1).max(64),
  action: z.enum(AUDIT_ACTIONS),
  actor_id: z.string().max(64).nullable(),
  actor_role: z.enum(USER_ROLES).nullable(),
  actor_email: z.string().max(120),
  detail: z.string().max(200).nullable(),
  created_at: z.string(),
});
export type AuditLogEntryDto = z.infer<typeof auditLogEntryDtoSchema>;
