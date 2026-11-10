import { describe, expect, it } from 'vitest';
import { createDemoServices, USER, ADMIN } from '@/test/demoServices';
import { readDemoDb } from './demoDb';
import { PBKDF2_ITERATIONS, hashPassword, verifyPassword } from './passwordHash';

describe('base de la demo (localStorage)', () => {
  it('si los datos están corruptos o manipulados, vuelve a sembrar en vez de fallar', async () => {
    window.localStorage.setItem('inmo-demo:v1:db', '{"users":[{"role":"superadmin"}]}');
    const s = createDemoServices();
    await expect(s.auth.login(USER)).resolves.toMatchObject({ user: { role: 'user' } });
  });

  it('"Reiniciar demo" borra cuentas nuevas y sesiones, y lo registra en la bitácora', async () => {
    const s = createDemoServices();
    await s.auth.register({
      fullName: 'Pedro Gómez',
      email: 'pedro@correo.co',
      phone: '3001234567',
      password: 'Envigado-Sol-77',
      consentAccepted: true,
    });
    await s.auth.login(ADMIN);
    await s.demo.reset();

    const db = readDemoDb();
    expect(db.users.map((u) => u.email)).toEqual(['admin@demo.co', 'usuario@demo.co']);
    expect(db.refresh_tokens).toHaveLength(0);
    expect(s.tokens.get()).toBeNull();
    expect(db.audit_log[0]).toMatchObject({ action: 'demo.reset', actor_email: 'admin@demo.co' });
  });

  it('"Reiniciar demo" sin sesión registra al visitante enmascarado y sin rol', async () => {
    const s = createDemoServices();
    await s.demo.reset();
    expect(readDemoDb().audit_log[0]).toMatchObject({
      action: 'demo.reset',
      actor_id: null,
      actor_role: null,
      actor_email: 'v***@demo',
    });
  });

  it('solo usa claves con el prefijo de la demo', async () => {
    const s = createDemoServices();
    await s.auth.login(USER);
    const keys = Object.keys(window.localStorage);
    expect(keys.length).toBeGreaterThan(0);
    keys.forEach((k) => expect(k.startsWith('inmo-demo:v1:')).toBe(true));
  });
});

describe('hash de contraseñas (PBKDF2)', () => {
  it('usa al menos 600.000 iteraciones y verifica correctamente', async () => {
    expect(PBKDF2_ITERATIONS).toBeGreaterThanOrEqual(600_000);
    const hash = await hashPassword('Clave-Segura-2026');
    expect(await verifyPassword('Clave-Segura-2026', hash)).toBe(true);
    expect(await verifyPassword('clave-segura-2026', hash)).toBe(false);
  });

  it('rechaza un hash "debilitado" con menos iteraciones', async () => {
    const hash = await hashPassword('Clave-Segura-2026');
    const weakened = hash.replace('$600000$', '$1000$');
    expect(await verifyPassword('Clave-Segura-2026', weakened)).toBe(false);
  });
});
