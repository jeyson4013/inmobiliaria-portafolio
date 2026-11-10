import type { Paginated } from '@/types/api';
import type { AuditLogEntry } from '@/types/auth';
import { toAuditLogEntry } from '../auth/auth.mapper';
import type { TokenStore } from '../auth/tokenStore';
import { readDemoDb } from '../demo/demoDb';
import type { MockBackend } from '../demo/mockBackend';
import { maybeFail, simulateLatency } from '../mockUtils';
import type { IAuditLogService } from './auditLog.service';

const MAX_PAGE_SIZE = 50;

/** GET /admin/audit-log: el rol se valida en el "servidor" (403 para un user con token válido). */
export class MockAuditLogService implements IAuditLogService {
  private readonly backend: MockBackend;
  private readonly tokens: TokenStore;

  constructor(backend: MockBackend, tokens: TokenStore) {
    this.backend = backend;
    this.tokens = tokens;
  }

  async list(page = 1, pageSize = 20): Promise<Paginated<AuditLogEntry>> {
    await simulateLatency();
    maybeFail();
    await this.backend.ready();
    this.backend.authorize(this.tokens.get(), 'admin');

    const size = Math.min(Math.max(Math.trunc(pageSize), 1), MAX_PAGE_SIZE);
    const all = readDemoDb().audit_log; // Ya está ordenada: la más reciente primero.
    const totalPages = Math.max(Math.ceil(all.length / size), 1);
    const current = Math.min(Math.max(Math.trunc(page), 1), totalPages);
    return {
      items: all.slice((current - 1) * size, current * size).map(toAuditLogEntry),
      total: all.length,
      page: current,
      pageSize: size,
      totalPages,
    };
  }
}
