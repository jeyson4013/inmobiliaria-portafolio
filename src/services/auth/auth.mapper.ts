import type { AuditLogEntry, AuthSession, User } from '@/types/auth';
import type { AuditLogEntryDto, AuthSessionDto, UserDto } from './auth.dto';

/** API (snake_case) → dominio (camelCase). Los componentes nunca ven el DTO. */
export function toUser(dto: UserDto): User {
  return {
    id: dto.id,
    fullName: dto.full_name,
    email: dto.email,
    phone: dto.phone,
    role: dto.role,
    createdAt: dto.created_at,
  };
}

export function toAuthSession(dto: AuthSessionDto): AuthSession {
  return { accessToken: dto.access_token, expiresAt: dto.expires_at, user: toUser(dto.user) };
}

export function toAuditLogEntry(dto: AuditLogEntryDto): AuditLogEntry {
  return {
    id: dto.id,
    action: dto.action,
    actorId: dto.actor_id,
    actorRole: dto.actor_role,
    actorEmail: dto.actor_email,
    detail: dto.detail ?? undefined,
    createdAt: dto.created_at,
  };
}
