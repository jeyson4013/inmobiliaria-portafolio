import { z } from 'zod';
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '@/config/demo';
import { auditLogEntryDtoSchema, userDtoSchema } from '../auth/auth.dto';
import { clearAllDemo, readDemo, writeDemo } from './demoStorage';
import { hashPassword } from './passwordHash';

/** "Base de datos" del servidor simulado (tablas en snake_case, como las tendrá PostgreSQL). */
const userRecordSchema = userDtoSchema.extend({ password_hash: z.string().max(200) });

const refreshTokenRecordSchema = z.object({
  /** SHA-256 del token: el servidor nunca guarda el refresh token en claro. */
  token_hash: z.string().max(100),
  user_id: z.string().max(64),
  expires_at: z.number(),
  revoked_at: z.number().nullable(),
});

const throttleRecordSchema = z.object({
  attempts: z.array(z.number()).max(100),
  failures: z.number().int().min(0),
  locked_until: z.number().nullable(),
});

const demoDbSchema = z.object({
  users: z.array(userRecordSchema),
  refresh_tokens: z.array(refreshTokenRecordSchema),
  audit_log: z.array(auditLogEntryDtoSchema),
  throttle: z.record(z.string(), throttleRecordSchema),
});

export type UserRecord = z.infer<typeof userRecordSchema>;
export type RefreshTokenRecord = z.infer<typeof refreshTokenRecordSchema>;
export type ThrottleRecord = z.infer<typeof throttleRecordSchema>;
export type DemoDb = z.infer<typeof demoDbSchema>;

const DB_KEY = 'db';

/** Datos de ejemplo. Las cuentas de demo se siembran directo (exentas de la política de registro). */
async function buildSeed(now: number): Promise<DemoDb> {
  const users = await Promise.all(
    DEMO_ACCOUNTS.map(async (account, i) => ({
      id: `demo-${account.role}-${i + 1}`,
      full_name: account.fullName,
      email: account.email,
      phone: account.phone,
      role: account.role,
      created_at: new Date(now).toISOString(),
      password_hash: await hashPassword(DEMO_PASSWORD),
    })),
  );
  return { users, refresh_tokens: [], audit_log: [], throttle: {} };
}

let seeding: Promise<void> | null = null;

/** Garantiza que exista una base válida: si falta o está corrupta, la vuelve a sembrar. */
export async function ensureDemoDb(now: number): Promise<void> {
  if (readDemo(DB_KEY, demoDbSchema)) return;
  seeding ??= buildSeed(now)
    .then((db) => writeDemo(DB_KEY, db))
    .finally(() => {
      seeding = null;
    });
  await seeding;
}

/**
 * Lee, modifica y guarda en un solo paso SÍNCRONO (sin awaits en medio: no se pisan cambios).
 * Llamar después de `ensureDemoDb`.
 */
export function mutateDemoDb<T>(fn: (db: DemoDb) => T): T {
  const db = readDemo(DB_KEY, demoDbSchema);
  if (!db) throw new Error('La base de la demo no está inicializada');
  const result = fn(db);
  writeDemo(DB_KEY, db);
  return result;
}

export function readDemoDb(): DemoDb {
  const db = readDemo(DB_KEY, demoDbSchema);
  if (!db) throw new Error('La base de la demo no está inicializada');
  return db;
}

/** Borra todo (incluida la "cookie" de sesión) y vuelve a sembrar. */
export async function resetDemoDb(now: number): Promise<void> {
  clearAllDemo();
  await ensureDemoDb(now);
}
