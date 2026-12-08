import { describe, expect, it } from 'vitest';
import type { ThrottleRecord } from './demoDb';
import { recordAttempt, recordFailure, recordSuccess, retryAfterSeconds } from './loginThrottle';

const EMAIL = 'cliente@correo.co';

describe('bloqueo progresivo', () => {
  it('bloquea 1 min a los 10 fallos, 5 min a los 15 y 15 min desde los 20', () => {
    const table: Record<string, ThrottleRecord> = {};
    const locks: (number | null)[] = [];
    for (let i = 1; i <= 25; i++) locks.push(recordFailure(table, EMAIL, 0));
    expect(locks[8]).toBeNull(); // 9.º fallo
    expect(locks[9]).toBe(1); // 10.º
    expect(locks[14]).toBe(5); // 15.º
    expect(locks[19]).toBe(15); // 20.º
    expect(locks[24]).toBe(15); // 25.º (tope)
    expect(locks.filter(Boolean)).toHaveLength(4);
  });

  it('mientras está bloqueada devuelve la espera, y un login correcto reinicia el contador', () => {
    const table: Record<string, ThrottleRecord> = {};
    for (let i = 0; i < 10; i++) recordFailure(table, EMAIL, 1_000);
    expect(retryAfterSeconds(table, EMAIL, 1_000)).toBe(60);
    expect(retryAfterSeconds(table, EMAIL, 61_001)).toBeNull();
    recordSuccess(table, EMAIL);
    expect(recordFailure(table, EMAIL, 70_000)).toBeNull(); // Vuelve a empezar desde 1.
  });
});

describe('rate limit', () => {
  it('permite 5 intentos por minuto por IP + cuenta', () => {
    const table: Record<string, ThrottleRecord> = {};
    for (let i = 0; i < 5; i++) {
      expect(retryAfterSeconds(table, EMAIL, i * 1000)).toBeNull();
      recordAttempt(table, EMAIL, i * 1000);
    }
    expect(retryAfterSeconds(table, EMAIL, 5_000)).toBe(55);
    expect(retryAfterSeconds(table, EMAIL, 60_001)).toBeNull();
  });

  it('limita a 20 intentos por minuto por IP aunque se cambie de cuenta (password spraying)', () => {
    const table: Record<string, ThrottleRecord> = {};
    for (let i = 0; i < 20; i++) recordAttempt(table, `cuenta${i}@correo.co`, 0);
    expect(retryAfterSeconds(table, 'otra@correo.co', 1_000)).toBe(59);
  });
});
