/** Origen del lead: permite medir qué punto de contacto convierte más. */
export const LEAD_SOURCES = ['formulario_detalle', 'formulario_contacto', 'whatsapp'] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

/** Datos mínimos para contactar al prospecto (minimización de datos, Ley 1581/2012). */
export interface LeadInput {
  fullName: string;
  phone: string;
  email: string;
  message?: string;
  propertyId?: string;
  source: LeadSource;
  /** Autorización de tratamiento de datos: obligatoria. */
  consentAccepted: true;
}

export interface Lead extends LeadInput {
  id: string;
  /** Fecha ISO 8601. */
  createdAt: string;
}
