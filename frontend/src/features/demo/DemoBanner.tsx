import { useState } from 'react';
import { FlaskConical, RotateCcw } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { demoService } from '@/services';

/**
 * Aviso permanente del MODO DEMO (docs/02): datos ficticios, no es un sitio publicado.
 * "Reiniciar demo" borra lo guardado en este navegador y recarga los datos de ejemplo.
 */
export function DemoBanner() {
  const [busy, setBusy] = useState(false);

  const reset = async () => {
    if (
      !window.confirm(
        '¿Reiniciar la demo? Se borran las cuentas y datos creados en este navegador.',
      )
    ) {
      return;
    }
    setBusy(true);
    try {
      await demoService.reset();
    } finally {
      // Recarga completa: todo el estado de la app vuelve a empezar desde los datos de ejemplo.
      window.location.assign('/');
    }
  };

  return (
    <div className="bg-bosque-900 text-white">
      <Container className="flex min-h-10 items-center justify-between gap-3 py-1.5 text-sm">
        <p className="flex min-w-0 items-center gap-2">
          <FlaskConical aria-hidden="true" className="size-4 shrink-0 text-guayacan" />
          <span>
            <strong className="text-guayacan">DEMO</strong>
            <span className="hidden sm:inline"> · Datos ficticios, solo para demostración</span>
          </span>
        </p>
        <button
          type="button"
          onClick={reset}
          disabled={busy}
          className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-bold whitespace-nowrap hover:bg-white/10 disabled:opacity-60"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {busy ? 'Reiniciando…' : 'Reiniciar demo'}
        </button>
      </Container>
    </div>
  );
}
