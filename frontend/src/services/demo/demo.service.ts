/** Acciones exclusivas del MODO DEMO (no existen en la API real). */
export interface IDemoService {
  /** Borra todo lo guardado en este navegador y vuelve a cargar los datos de ejemplo. */
  reset(): Promise<void>;
}
