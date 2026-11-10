/**
 * Política de contraseñas para TODO registro (docs/02):
 * mínimo 10 caracteres, máximo 128, sin contraseñas comunes y sin incluir el correo o el nombre.
 * Las cuentas sembradas de la demo (demo1234) están exentas porque NO pasan por el registro.
 * El backend repetirá esta validación con una lista más amplia (ej. 100.000 contraseñas filtradas).
 */
export const PASSWORD_MIN = 10;
export const PASSWORD_MAX = 128;

/** Contraseñas comunes de 10+ caracteres (en inglés y en español/Colombia). Se comparan en minúsculas. */
// prettier-ignore
const COMMON_PASSWORDS = new Set([
  '1234567890', '0123456789', '0987654321', '9876543210', '1122334455', '1234512345',
  '1111111111', '0000000000', '1212121212', '1231231234', '12345678910', '123456789a',
  '123456789q', 'a123456789', 'q123456789', 'qwertyuiop', 'asdfghjkl1', 'zxcvbnm123',
  'qwerty1234', 'qwerty12345', '1qaz2wsx3edc', '1q2w3e4r5t', 'q1w2e3r4t5', 'qazwsxedc1',
  'password12', 'password123', 'password1234', 'passw0rd123', 'p@ssw0rd123', 'iloveyou12',
  'abcdefghij', 'abcd123456', 'abc1234567', 'abcdef1234', 'football12', 'baseball12',
  'superman12', 'starwars12', 'princess12', 'sunshine12', 'whatever12', 'trustno1234',
  'welcome123', 'welcome1234', 'changeme123', 'letmein1234', 'administrator', 'admin12345',
  'admin123456', 'administrador', 'contrasena', 'contraseña', 'contrasena1', 'contraseña1',
  'contrasena123', 'contraseña123', 'micontrasena', 'micontraseña', 'clave12345', 'clave123456',
  'colombia123', 'colombia1234', 'colombia2024', 'colombia2025', 'colombia2026', 'medellin123',
  'medellin1234', 'medellin2024', 'medellin2025', 'medellin2026', 'antioquia123', 'nacional123',
  'atleticonacional', 'independiente', 'bogota12345', 'teamo12345', 'teamomucho', 'tequiero123',
  'mariposa123', 'princesa123', 'corazon123', 'amorcito123', 'familia123', 'familia1234',
  'inmobiliaria', 'apartamento', 'apartamento1', 'inmueble123', 'casa123456', 'dios123456',
  'jesus12345', 'cristo1234', 'santiago123', 'valentina123', 'sebastian123', 'alejandro123',
  'danielaa123', 'camila12345', 'samuel12345', 'futbol12345', 'america123', 'millonarios',
  'qwertyqwerty', 'asdfasdfasdf', 'zaq12wsxcde', 'aaaaaaaaaa', 'abcabcabcabc', 'holahola123',
  'hola123456', 'holamundo123', 'usuario123', 'usuario1234', 'demo123456', 'prueba1234',
  'prueba12345', 'test123456', 'testing123', 'computador1', 'computadora', 'internet123',
]);

export interface PasswordContext {
  email?: string;
  fullName?: string;
}

/** Fragmentos personales que no deben aparecer en la contraseña (≥ 4 letras). */
function personalTokens({ email, fullName }: PasswordContext): string[] {
  const local = email?.split('@')[0] ?? '';
  const names = (fullName ?? '').split(/\s+/);
  return [local, ...names].map((t) => t.toLowerCase()).filter((t) => t.length >= 4);
}

export interface PasswordCheck {
  minLength: boolean;
  notCommon: boolean;
  notPersonal: boolean;
}

/** Resultado por regla: lo usa el formulario para mostrar los requisitos en vivo. */
export function checkPassword(password: string, context: PasswordContext = {}): PasswordCheck {
  const lower = password.toLowerCase();
  const allSameChar = password.length > 0 && new Set(password).size === 1;
  return {
    minLength: password.length >= PASSWORD_MIN && password.length <= PASSWORD_MAX,
    notCommon: !COMMON_PASSWORDS.has(lower) && !allSameChar,
    notPersonal: !personalTokens(context).some((token) => lower.includes(token)),
  };
}

/** Primer mensaje de error, o null si cumple todo. */
export function passwordError(password: string, context: PasswordContext = {}): string | null {
  if (password.length > PASSWORD_MAX) return `Máximo ${PASSWORD_MAX} caracteres`;
  const check = checkPassword(password, context);
  if (!check.minLength) return `Usa al menos ${PASSWORD_MIN} caracteres`;
  if (!check.notCommon) return 'Esa contraseña es muy común. Elige otra más difícil de adivinar';
  if (!check.notPersonal) return 'No uses tu nombre ni tu correo en la contraseña';
  return null;
}
