interface SpinnerProps {
  label?: string;
}

/** Indicador de carga accesible (anunciado por lectores de pantalla). */
export function Spinner({ label = 'Cargando…' }: SpinnerProps) {
  return (
    <div role="status" className="flex items-center gap-3 text-tierra">
      <span
        aria-hidden="true"
        className="size-6 animate-spin rounded-full border-3 border-montana-100 border-t-montana"
      />
      <span>{label}</span>
    </div>
  );
}
