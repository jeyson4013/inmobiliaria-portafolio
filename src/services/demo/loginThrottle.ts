import type { ThrottleRecord } from './demoDb';

/**
 * Rate limiting y bloqueo progresivo del login (docs/02), igual que hará slowapi + Redis:
 * - 5 intentos/min por IP + cuenta, y 20 intentos/min por IP (frena el "password spraying").
 * - Tras 10 fallos seguidos de una cuenta: bloqueo de 1 min; cada 5 fallos más: 5 min, luego 15 min.
 * - Las claves usan el correo escrito, exista o no la cuenta: la respuesta es idéntica (no revela cuentas).
 * En la demo la "IP" es el navegador (constante), porque no hay servidor.
 */
export const LOGIN_LIMITS = {
  windowMs: 60_000,
  perAccountAndIp: 5,
  perIp: 20,
  lockAfterFailures: 10,
  lockEveryFailures: 5,
  lockMinutes: [1, 5, 15],
} as const;

const DEMO_CLIENT_IP = 'navegador-demo';

export function throttleKeys(email: string) {
  return {
    account: `acct:${email}`,
    accountAndIp: `ipacct:${DEMO_CLIENT_IP}:${email}`,
    ip: `ip:${DEMO_CLIENT_IP}`,
  };
}

const empty = (): ThrottleRecord => ({ attempts: [], failures: 0, locked_until: null });

export function getRecord(table: Record<string, ThrottleRecord>, key: string): ThrottleRecord {
  table[key] ??= empty();
  return table[key];
}

function recentAttempts(record: ThrottleRecord, now: number): number[] {
  return record.attempts.filter((t) => now - t < LOGIN_LIMITS.windowMs);
}

/** Segundos de espera si el intento está bloqueado, o null si puede continuar. */
export function retryAfterSeconds(
  table: Record<string, ThrottleRecord>,
  email: string,
  now: number,
): number | null {
  const keys = throttleKeys(email);
  const account = getRecord(table, keys.account);
  if (account.locked_until && account.locked_until > now) {
    return Math.ceil((account.locked_until - now) / 1000);
  }
  const limits: [string, number][] = [
    [keys.accountAndIp, LOGIN_LIMITS.perAccountAndIp],
    [keys.ip, LOGIN_LIMITS.perIp],
  ];
  for (const [key, max] of limits) {
    const recent = recentAttempts(getRecord(table, key), now);
    if (recent.length >= max) {
      const oldest = recent[0] ?? now;
      return Math.max(1, Math.ceil((LOGIN_LIMITS.windowMs - (now - oldest)) / 1000));
    }
  }
  return null;
}

/** Cuenta el intento (exitoso o no) en las ventanas de rate limit. */
export function recordAttempt(table: Record<string, ThrottleRecord>, email: string, now: number) {
  const keys = throttleKeys(email);
  for (const key of [keys.accountAndIp, keys.ip]) {
    const record = getRecord(table, key);
    record.attempts = [...recentAttempts(record, now), now];
  }
}

/** Suma un fallo. Devuelve los minutos de bloqueo si este fallo activa uno. */
export function recordFailure(
  table: Record<string, ThrottleRecord>,
  email: string,
  now: number,
): number | null {
  const record = getRecord(table, throttleKeys(email).account);
  record.failures += 1;
  const over = record.failures - LOGIN_LIMITS.lockAfterFailures;
  if (over < 0 || over % LOGIN_LIMITS.lockEveryFailures !== 0) return null;
  const step = Math.min(over / LOGIN_LIMITS.lockEveryFailures, LOGIN_LIMITS.lockMinutes.length - 1);
  const minutes = LOGIN_LIMITS.lockMinutes[step] ?? 15;
  record.locked_until = now + minutes * 60_000;
  return minutes;
}

/** Login correcto: se reinician los fallos y el bloqueo de la cuenta. */
export function recordSuccess(table: Record<string, ThrottleRecord>, email: string) {
  const record = getRecord(table, throttleKeys(email).account);
  record.failures = 0;
  record.locked_until = null;
}
