/**
 * Hash de contraseñas del MODO DEMO con Web Crypto (sin dependencias).
 * PBKDF2-HMAC-SHA256, 600.000 iteraciones (mínimo OWASP 2023), salt aleatorio de 16 bytes por usuario.
 * El backend real usará Argon2 (docs/02). Formato: pbkdf2_sha256$<iteraciones>$<salt b64>$<hash b64>.
 */
export const PBKDF2_ITERATIONS = 600_000;
const SALT_BYTES = 16;
const HASH_BITS = 256;
const PREFIX = 'pbkdf2_sha256';

function toBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
}

async function derive(
  password: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number,
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    key,
    HASH_BITS,
  );
  return new Uint8Array(bits);
}

/** Comparación en tiempo constante (no revela cuántos bytes coinciden). */
function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const hash = await derive(password, salt, PBKDF2_ITERATIONS);
  return `${PREFIX}$${PBKDF2_ITERATIONS}$${toBase64(salt)}$${toBase64(hash)}`;
}

/** Rechaza hashes con menos iteraciones que el mínimo (no se acepta un hash "debilitado"). */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [prefix, iterationsText, saltB64, hashB64] = stored.split('$');
  const iterations = Number(iterationsText);
  if (prefix !== PREFIX || !saltB64 || !hashB64 || !(iterations >= PBKDF2_ITERATIONS)) return false;
  try {
    const candidate = await derive(password, fromBase64(saltB64), iterations);
    return constantTimeEqual(candidate, fromBase64(hashB64));
  } catch {
    return false;
  }
}

/** Hash de relleno: se verifica contra él cuando el correo no existe, para igualar el tiempo de respuesta. */
let dummyHash: Promise<string> | undefined;
export function getDummyHash(): Promise<string> {
  dummyHash ??= hashPassword(crypto.randomUUID());
  return dummyHash;
}
