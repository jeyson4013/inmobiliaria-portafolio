/** Normaliza texto para búsquedas: minúsculas y sin tildes ("Belén" → "belen"). */
export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Genera un slug legible para URLs compartibles y SEO. */
export function slugify(value: string): string {
  return normalizeText(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
