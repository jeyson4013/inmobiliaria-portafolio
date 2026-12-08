import { z } from 'zod';
import { leadInputSchema } from '../leads/lead.schema';
import { PASSWORD_MAX, passwordError } from './passwordPolicy';

/** Se reutilizan las reglas del lead (Fase 6): nombre, celular colombiano y correo. */
const { fullName, phone, email } = leadInputSchema.shape;

/** Longitud y contraseñas comunes: se valida en el campo (el error aparece aunque otro campo falle). */
const password = z
  .string()
  .max(PASSWORD_MAX, `Máximo ${PASSWORD_MAX} caracteres`)
  .superRefine((value, ctx) => {
    const message = passwordError(value);
    if (message) ctx.addIssue({ code: 'custom', message });
  });

/** Que la contraseña no contenga el nombre ni el correo (necesita los otros campos). */
function notPersonal(
  value: { password: string; email: string; fullName: string },
  ctx: z.RefinementCtx,
): void {
  const message = passwordError(value.password, value);
  if (message) ctx.addIssue({ code: 'custom', path: ['password'], message });
}

/**
 * Registro (lo valida el servicio, como hará Pydantic con extra="forbid").
 * `.strict()`: un campo extra como `role: 'admin'` hace fallar la validación → no se puede crear un admin.
 */
export const registerInputSchema = z
  .object({
    fullName,
    email,
    phone,
    password,
    consentAccepted: z.literal(true, 'Debes autorizar el tratamiento de tus datos'),
  })
  .strict()
  .superRefine(notPersonal);

/** Formulario de registro (lo que escribe el usuario). */
export const registerFormSchema = z
  .object({
    fullName,
    email,
    phone,
    password,
    consentAccepted: z.boolean().refine((v) => v, 'Debes autorizar el tratamiento de tus datos'),
  })
  .superRefine(notPersonal);

export type RegisterFormInput = z.input<typeof registerFormSchema>;
export type RegisterFormOutput = z.output<typeof registerFormSchema>;

/** Login: solo forma (no se revela la política aquí para no dar pistas). */
export const loginInputSchema = z
  .object({
    email: z.string().trim().toLowerCase().min(1, 'Escribe tu correo').max(120),
    password: z.string().min(1, 'Escribe tu contraseña').max(PASSWORD_MAX),
  })
  .strict();

export type LoginFormInput = z.input<typeof loginInputSchema>;
export type LoginFormOutput = z.output<typeof loginInputSchema>;
