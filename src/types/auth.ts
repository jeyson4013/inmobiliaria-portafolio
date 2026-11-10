/**
 * Contratos de autenticación y roles (fuente de verdad con la futura API FastAPI).
 * El ROL SE VALIDA SIEMPRE EN EL SERVIDOR: en el frontend solo decide qué se muestra (UX).
 */
export const USER_ROLES = ['admin', 'user'] as const;
export type UserRole = (typeof USER_ROLES)[number];

export interface User {
  id: string;
  fullName: string;
  email: string;
  /** Celular colombiano normalizado (10 dígitos, empieza por 3). */
  phone: string;
  role: UserRole;
  /** Fecha ISO 8601. */
  createdAt: string;
}

/**
 * Sesión activa. El access token vive SOLO en memoria (nunca en localStorage).
 * El refresh token no aparece aquí: en producción es una cookie HttpOnly que JavaScript no puede leer.
 */
export interface AuthSession {
  accessToken: string;
  /** Vencimiento del access token (ISO 8601, ≈15 min). */
  expiresAt: string;
  user: User;
}

/** Registro público: NO tiene campo `role` (siempre crea un `user`; el esquema rechaza campos extra). */
export interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  /** Autorización de tratamiento de datos (Ley 1581 de 2012): obligatoria. */
  consentAccepted: true;
}

export interface LoginInput {
  email: string;
  password: string;
}

/** Acciones registradas en la bitácora de auditoría. F10 agregará las de agenda. */
export const AUDIT_ACTIONS = [
  'auth.login',
  'auth.logout',
  'auth.login_failed',
  'auth.locked',
  'demo.reset',
] as const;
export type AuditAction = (typeof AUDIT_ACTIONS)[number];

/** Quién, qué y cuándo. Sin datos personales de clientes: el correo de no-admins va enmascarado. */
export interface AuditLogEntry {
  id: string;
  action: AuditAction;
  /** null si la cuenta no existe (ej. intento fallido con un correo desconocido). */
  actorId: string | null;
  actorRole: UserRole | null;
  /** Completo para el personal (admin); enmascarado (j***@correo.co) para el resto. */
  actorEmail: string;
  /** Detalle no sensible (ej. "bloqueo de 5 min"). */
  detail?: string;
  createdAt: string;
}
