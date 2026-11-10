/**
 * Enmascara un correo para registros (bitácora): "juana.perez@correo.co" → "j***@correo.co".
 * Minimización de datos (Ley 1581): basta para identificar el caso sin exponer la dirección completa.
 */
export function maskEmail(email: string): string {
  const [local = '', domain = ''] = email.split('@');
  if (!domain) return '***';
  return `${local.slice(0, 1) || '*'}***@${domain}`;
}
