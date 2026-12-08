/**
 * Datos estructurados (schema.org) para que Google entienda la página.
 * Se inserta como texto (sin dangerouslySetInnerHTML) y se escapa "<" para que ningún dato
 * pueda cerrar la etiqueta <script> (defensa contra XSS).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json">{json}</script>;
}
