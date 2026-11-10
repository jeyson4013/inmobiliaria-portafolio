import { beforeEach, describe, expect, it } from 'vitest';
import type { ApiError } from '@/services/http/apiError';
import {
  ADMIN,
  catchError,
  createDemoServices,
  type DemoServices,
  USER,
} from '@/test/demoServices';

/**
 * TODOS los endpoints de admin. Cada fase que agregue uno (F10 agenda, F11 KPIs) DEBE sumarlo aquí:
 * la prueba verifica que un `user` con token VÁLIDO recibe 403 en cada uno.
 */
const ADMIN_ENDPOINTS: [string, (s: DemoServices) => Promise<unknown>][] = [
  ['GET /admin/audit-log', (s) => s.auditLog.list(1)],
];

let s: DemoServices;
beforeEach(() => {
  s = createDemoServices();
});

describe.each(ADMIN_ENDPOINTS)('%s', (_name, call) => {
  it('responde 403 a un user con token válido', async () => {
    await s.auth.login(USER);
    await expect(s.auth.me()).resolves.toMatchObject({ role: 'user' }); // El token sí es válido.
    const error = (await catchError(call(s))) as ApiError;
    expect(error.code).toBe('FORBIDDEN');
    expect(error.status).toBe(403);
  });

  it('responde 401 sin sesión', async () => {
    const error = (await catchError(call(s))) as ApiError;
    expect(error.code).toBe('UNAUTHORIZED');
  });

  it('funciona para el admin', async () => {
    await s.auth.login(ADMIN);
    await expect(call(s)).resolves.toBeDefined();
  });
});

describe('bitácora de auditoría', () => {
  it('registra quién, qué y cuándo (login y logout del admin), la más reciente primero', async () => {
    await s.auth.login(ADMIN);
    await s.auth.logout();
    await s.auth.login(ADMIN);
    const page = await s.auditLog.list(1);
    expect(page.items.map((e) => e.action)).toEqual(['auth.login', 'auth.logout', 'auth.login']);
    expect(page.items[0]).toMatchObject({
      actorEmail: ADMIN.email,
      actorRole: 'admin',
      createdAt: expect.any(String),
    });
  });

  it('no registra contraseñas ni correos completos de usuarios', async () => {
    await catchError(s.auth.login({ email: 'cliente@correo.co', password: 'Secreta-12345' }));
    await s.auth.login(ADMIN);
    const text = JSON.stringify(await s.auditLog.list(1));
    expect(text).not.toContain('Secreta-12345');
    expect(text).not.toContain('cliente@correo.co');
    expect(text).toContain('c***@correo.co');
  });

  it('pagina con tope de 50 por página', async () => {
    await s.auth.login(ADMIN);
    const page = await s.auditLog.list(1, 999);
    expect(page.pageSize).toBe(50);
  });
});
