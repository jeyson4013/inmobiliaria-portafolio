import type { Paginated } from '@/types/api';
import type { AuditLogEntry } from '@/types/auth';

/** Bitácora de auditoría. SOLO ADMIN: el servidor responde 403 a cualquier otro rol. */
export interface IAuditLogService {
  list(page?: number, pageSize?: number): Promise<Paginated<AuditLogEntry>>;
}
