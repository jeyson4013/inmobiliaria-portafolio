import { MockAuditLogService } from '@/services/admin/auditLog.mock';
import { MockAuthService } from '@/services/auth/auth.mock';
import { TokenStore } from '@/services/auth/tokenStore';
import { MockDemoService } from '@/services/demo/demo.mock';
import { MockBackend } from '@/services/demo/mockBackend';
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '@/config/demo';

/** Servicios del modo demo aislados, con un reloj que la prueba controla. */
export function createDemoServices(start = Date.UTC(2026, 10, 9, 15, 0, 0)) {
  const clock = { now: start };
  const backend = new MockBackend({ now: () => clock.now });
  const tokens = new TokenStore();
  return {
    clock,
    advance(ms: number) {
      clock.now += ms;
    },
    backend,
    tokens,
    auth: new MockAuthService(backend, tokens),
    auditLog: new MockAuditLogService(backend, tokens),
    demo: new MockDemoService(backend, tokens),
  };
}

export type DemoServices = ReturnType<typeof createDemoServices>;

export const ADMIN = { email: DEMO_ACCOUNTS[0].email, password: DEMO_PASSWORD };
export const USER = { email: DEMO_ACCOUNTS[1].email, password: DEMO_PASSWORD };

/** Ejecuta la promesa y devuelve el error (falla la prueba si no hubo error). */
export async function catchError(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }
  throw new Error('Se esperaba un error y la operación terminó bien');
}
