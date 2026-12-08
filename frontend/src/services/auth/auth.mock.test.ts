import { beforeEach, describe, expect, it } from 'vitest';
import { ApiError } from '@/services/http/apiError';
import { readDemoDb } from '@/services/demo/demoDb';
import { TokenStore } from '@/services/auth/tokenStore';
import { MockAuthService } from '@/services/auth/auth.mock';
import type { RegisterInput } from '@/types/auth';
import {
  ADMIN,
  catchError,
  createDemoServices,
  type DemoServices,
  USER,
} from '@/test/demoServices';

const validRegistration: RegisterInput = {
  fullName: 'Juana Pérez',
  email: 'Juana.Perez@Correo.co',
  phone: '+57 310 123 4567',
  password: 'Laureles-Cafe-2026',
  consentAccepted: true,
};

let s: DemoServices;
beforeEach(() => {
  s = createDemoServices();
});

describe('login', () => {
  it('inicia sesión con las cuentas de demo y devuelve el rol correcto', async () => {
    const admin = await s.auth.login(ADMIN);
    expect(admin.user.role).toBe('admin');
    expect(s.tokens.get()).toBe(admin.accessToken);

    const user = await s.auth.login(USER);
    expect(user.user.role).toBe('user');
    // Nunca se expone el hash de la contraseña.
    expect(JSON.stringify(user)).not.toContain('pbkdf2');
  });

  it('usa el MISMO mensaje genérico para correo inexistente y contraseña errada', async () => {
    const wrongPassword = await catchError(s.auth.login({ ...ADMIN, password: 'otra-cosa-1' }));
    const unknownEmail = await catchError(
      s.auth.login({ email: 'nadie@demo.co', password: 'otra-cosa-1' }),
    );
    for (const error of [wrongPassword, unknownEmail]) {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).code).toBe('UNAUTHORIZED');
      expect((error as ApiError).message).toBe('Credenciales inválidas');
    }
  });

  it('rechaza campos extra en el login (role: "admin") con VALIDATION', async () => {
    const attack = { ...USER, role: 'admin' } as unknown as typeof USER;
    expect(((await catchError(s.auth.login(attack))) as ApiError).code).toBe('VALIDATION');
  });

  it('bitácora: el bloqueo del admin lleva su correo completo; el de un correo inexistente, enmascarado y sin rol', async () => {
    const ghost = { email: 'fantasma@demo.co', password: 'cualquiera-1' };
    for (let i = 0; i < 10; i++) {
      if (i === 5) s.advance(61_000);
      await catchError(s.auth.login({ ...ADMIN, password: 'mala-' + i }));
      await catchError(s.auth.login(ghost));
    }
    const locks = readDemoDb().audit_log.filter((e) => e.action === 'auth.locked');
    expect(locks).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ actor_email: 'admin@demo.co', actor_role: 'admin' }),
        expect.objectContaining({ actor_email: 'f***@demo.co', actor_role: null, actor_id: null }),
      ]),
    );
  });

  it('limita a 5 intentos por minuto (por IP + cuenta), aunque la contraseña sea correcta', async () => {
    for (let i = 0; i < 5; i++) {
      await catchError(s.auth.login({ ...USER, password: 'incorrecta-' + i }));
    }
    const sixth = (await catchError(s.auth.login(USER))) as ApiError;
    expect(sixth.code).toBe('RATE_LIMITED');
    expect(sixth.retryAfterSeconds).toBeGreaterThan(0);

    s.advance(61_000); // Pasa la ventana de 1 minuto.
    await expect(s.auth.login(USER)).resolves.toMatchObject({ user: { role: 'user' } });
  });

  it('bloquea la cuenta tras 10 fallos (1 min) y registra login_failed y locked en la bitácora', async () => {
    for (let i = 0; i < 10; i++) {
      if (i === 5) s.advance(61_000); // Respeta el rate limit para llegar a 10 fallos.
      await catchError(s.auth.login({ ...USER, password: 'incorrecta-' + i }));
    }
    const db = readDemoDb();
    const lockedUntil = db.throttle[`acct:${USER.email}`]?.locked_until;
    expect(lockedUntil).toBe(s.clock.now + 60_000);
    const locked = (await catchError(s.auth.login(USER))) as ApiError;
    expect(locked.code).toBe('RATE_LIMITED'); // Bloqueada aunque la contraseña sea correcta.
    expect(locked.retryAfterSeconds).toBe(60);

    const log = db.audit_log;
    expect(log.filter((e) => e.action === 'auth.login_failed')).toHaveLength(10);
    const lockEntry = log.find((e) => e.action === 'auth.locked');
    expect(lockEntry?.detail).toBe('Bloqueo de 1 min');
    // Correo de un user: enmascarado en la bitácora (minimización de datos).
    expect(lockEntry?.actor_email).toBe('u***@demo.co');

    s.advance(61_000); // Termina el bloqueo de 1 minuto.
    await expect(s.auth.login(USER)).resolves.toMatchObject({ user: { role: 'user' } });
  });

  it('aplica el mismo bloqueo a correos que no existen (no revela qué cuentas hay)', async () => {
    const ghost = { email: 'fantasma@demo.co', password: 'cualquiera-1' };
    for (let i = 0; i < 10; i++) {
      if (i === 5) s.advance(61_000);
      await catchError(s.auth.login(ghost));
    }
    expect(readDemoDb().throttle[`acct:${ghost.email}`]?.locked_until).toBe(s.clock.now + 60_000);
    const locked = (await catchError(s.auth.login(ghost))) as ApiError;
    expect(locked.code).toBe('RATE_LIMITED');
    expect(locked.retryAfterSeconds).toBe(60);
  });
});

describe('registro', () => {
  it('crea SIEMPRE un user, normaliza correo y celular, e inicia sesión', async () => {
    const session = await s.auth.register(validRegistration);
    expect(session.user).toMatchObject({
      role: 'user',
      email: 'juana.perez@correo.co',
      phone: '3101234567',
    });
    expect(s.tokens.get()).toBe(session.accessToken);
  });

  it('rechaza el intento de crear un admin enviando role: "admin" (campo extra)', async () => {
    const attack = { ...validRegistration, role: 'admin' } as unknown as RegisterInput;
    const error = (await catchError(s.auth.register(attack))) as ApiError;
    expect(error.code).toBe('VALIDATION');
    await s.backend.ready();
    expect(readDemoDb().users.some((u) => u.email === 'juana.perez@correo.co')).toBe(false);
    expect(readDemoDb().users.filter((u) => u.role === 'admin')).toHaveLength(1);
  });

  it.each([
    ['menos de 10 caracteres (incluye demo1234)', 'demo1234'],
    ['contraseña común', 'medellin123'],
    ['contiene el nombre', 'JuanaSegura2026'],
    ['contiene el correo', 'juana.perez-99x'],
  ])('rechaza contraseñas débiles: %s', async (_case, password) => {
    const error = (await catchError(
      s.auth.register({ ...validRegistration, password }),
    )) as ApiError;
    expect(error.code).toBe('VALIDATION');
    expect(error.fieldErrors?.password?.[0]).toBeTruthy();
  });

  it('exige la autorización de datos (Ley 1581) y un celular colombiano válido', async () => {
    const noConsent = { ...validRegistration, consentAccepted: false } as unknown as RegisterInput;
    const e1 = (await catchError(s.auth.register(noConsent))) as ApiError;
    expect(e1.fieldErrors?.consentAccepted?.[0]).toBeTruthy();

    const e2 = (await catchError(
      s.auth.register({ ...validRegistration, phone: '6041234567' }),
    )) as ApiError;
    expect(e2.fieldErrors?.phone?.[0]).toBeTruthy();
  });

  it('limita a 5 registros por hora (el 6.º responde RATE_LIMITED con espera)', async () => {
    for (let i = 0; i < 5; i++) {
      await s.auth.register({ ...validRegistration, email: `cliente${i}@correo.co` });
    }
    const sixth = (await catchError(
      s.auth.register({ ...validRegistration, email: 'cliente9@correo.co' }),
    )) as ApiError;
    expect(sixth.code).toBe('RATE_LIMITED');
    expect(sixth.retryAfterSeconds).toBeGreaterThan(0);
    expect(readDemoDb().users.some((u) => u.email === 'cliente9@correo.co')).toBe(false);
  });

  it('responde 409 si el correo ya está registrado', async () => {
    const error = (await catchError(
      s.auth.register({ ...validRegistration, email: 'USUARIO@demo.co' }),
    )) as ApiError;
    expect(error.code).toBe('CONFLICT');
  });

  it('guarda la contraseña con PBKDF2 de 600.000 iteraciones y salt distinto por usuario', async () => {
    await s.auth.register(validRegistration);
    await s.auth.register({ ...validRegistration, email: 'otra@correo.co', fullName: 'Ana Gil' });
    const hashes = readDemoDb()
      .users.filter((u) => u.role === 'user' && !u.id.startsWith('demo-'))
      .map((u) => u.password_hash);
    expect(hashes).toHaveLength(2);
    hashes.forEach((h) => expect(h).toMatch(/^pbkdf2_sha256\$600000\$/));
    const salts = hashes.map((h) => h.split('$')[2]);
    expect(salts[0]).not.toBe(salts[1]);
    expect(JSON.stringify(readDemoDb())).not.toContain(validRegistration.password);
  });
});

describe('sesión (refresh y logout)', () => {
  it('restaura la sesión tras recargar (access token en memoria + cookie de refresh)', async () => {
    await s.auth.login(USER);
    // "Recargar la página": se pierde el access token de la memoria.
    const reloaded = new MockAuthService(s.backend, new TokenStore());
    const session = await reloaded.refresh();
    expect(session.user.email).toBe(USER.email);
  });

  it('rota el refresh token y, si se reutiliza uno viejo, cierra todas las sesiones', async () => {
    await s.auth.login(USER);
    const stolenCookie = s.backend.readRefreshCookie();
    const rotated = await s.auth.refresh(); // Rotación: la cookie anterior deja de servir.
    await expect(s.auth.me()).resolves.toMatchObject({ email: USER.email });

    // Un atacante reutiliza la cookie vieja.
    window.localStorage.setItem('inmo-demo:v1:refresh_cookie', JSON.stringify(stolenCookie));
    expect(((await catchError(s.auth.refresh())) as ApiError).code).toBe('UNAUTHORIZED');
    // También se revocó el access token vigente del usuario legítimo.
    s.tokens.set(rotated.accessToken);
    expect(((await catchError(s.auth.me())) as ApiError).code).toBe('UNAUTHORIZED');
  });

  it('detecta la reutilización de un refresh robado aunque se haya rotado hace más de 24 h', async () => {
    await s.auth.login(USER);
    const stolen = s.backend.readRefreshCookie();
    await s.auth.refresh(); // Rota: el robado queda revocado.
    s.advance(25 * 60 * 60_000); // 25 h después (el robado sigue sin vencer: TTL 7 días).
    await s.auth.refresh(); // La sesión legítima sigue rotando (y limpia tokens vencidos).
    const legit = s.backend.readRefreshCookie();

    window.localStorage.setItem('inmo-demo:v1:refresh_cookie', JSON.stringify(stolen));
    expect(((await catchError(s.auth.refresh())) as ApiError).code).toBe('UNAUTHORIZED');
    // La reutilización cerró TODAS las sesiones: la cookie legítima ya no sirve.
    window.localStorage.setItem('inmo-demo:v1:refresh_cookie', JSON.stringify(legit));
    expect(((await catchError(s.auth.refresh())) as ApiError).code).toBe('UNAUTHORIZED');
  });

  it('cerrar sesión invalida el refresh token y el access token', async () => {
    await s.auth.login(USER);
    const cookie = s.backend.readRefreshCookie();
    await s.auth.logout();
    expect(s.tokens.get()).toBeNull();
    expect(((await catchError(s.auth.refresh())) as ApiError).code).toBe('UNAUTHORIZED');

    // Aunque alguien conserve la cookie, ya fue revocada en el servidor.
    window.localStorage.setItem('inmo-demo:v1:refresh_cookie', JSON.stringify(cookie));
    expect(((await catchError(s.auth.refresh())) as ApiError).code).toBe('UNAUTHORIZED');
  });

  it('el access token vence a los 15 minutos', async () => {
    await s.auth.login(USER);
    await expect(s.auth.me()).resolves.toMatchObject({ email: USER.email });
    s.advance(15 * 60_000 + 1);
    expect(((await catchError(s.auth.me())) as ApiError).code).toBe('UNAUTHORIZED');
  });
});
