import { z } from 'zod';
import { LEAD_SOURCES } from '@/types/lead';

/** Quita espacios, guiones, paréntesis y el indicativo +57. */
function normalizeColombianPhone(value: string): string {
  return value.replace(/[\s\-().]/g, '').replace(/^(\+?57)(?=3\d{9}$)/, '');
}

/**
 * Validación del lead. Se reutilizará en el formulario (Fase 6) y la replica el backend.
 * Longitudes máximas en todo campo: primera barrera contra abuso y payloads gigantes.
 */
export const leadInputSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Escribe tu nombre completo')
    .max(80, 'Máximo 80 caracteres')
    .regex(/^[\p{L}\s'.-]+$/u, 'Solo letras y espacios'),
  phone: z
    .string()
    .trim()
    .max(20, 'Número demasiado largo')
    .transform(normalizeColombianPhone)
    .pipe(z.string().regex(/^3\d{9}$/, 'Ingresa un celular colombiano válido (10 dígitos)')),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(120, 'Máximo 120 caracteres')
    .pipe(z.email('Ingresa un correo válido')),
  message: z.string().trim().max(1000, 'Máximo 1000 caracteres').optional(),
  propertyId: z.string().max(64).optional(),
  source: z.enum(LEAD_SOURCES),
  consentAccepted: z.literal(true, 'Debes autorizar el tratamiento de tus datos'),
});

/**
 * Esquema del FORMULARIO (lo que escribe el usuario). El origen y el inmueble los pone la app.
 * `website` es un honeypot: campo invisible que solo llenan los bots.
 */
export const leadFormSchema = leadInputSchema
  .omit({ source: true, propertyId: true, consentAccepted: true })
  .extend({
    consentAccepted: z.boolean().refine((v) => v, 'Debes autorizar el tratamiento de tus datos'),
    website: z.string().max(200).optional(),
  });

export type LeadFormInput = z.input<typeof leadFormSchema>;
export type LeadFormOutput = z.output<typeof leadFormSchema>;
