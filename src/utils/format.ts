const COP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/** $890.000.000 */
export function formatCOP(value: number): string {
  return COP.format(value);
}

/** Formato corto para opciones de filtro: $890 millones, $1.850 millones, $3,8 millones. */
export function formatCOPShort(value: number): string {
  const millions = value / 1_000_000;
  const n = new Intl.NumberFormat('es-CO', { maximumFractionDigits: millions < 10 ? 1 : 0 });
  return `$${n.format(millions)} millones`;
}

export function formatArea(m2: number): string {
  return `${new Intl.NumberFormat('es-CO').format(m2)} m²`;
}

/** Plural simple en español: 1 habitación / 3 habitaciones. */
export function plural(count: number, singular: string, pluralForm: string): string {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}
