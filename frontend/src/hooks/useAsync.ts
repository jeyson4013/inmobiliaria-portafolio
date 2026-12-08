import { useCallback, useEffect, useEffectEvent, useState } from 'react';

export type AsyncState<T> =
  | { status: 'loading'; data?: T }
  | { status: 'error'; error: unknown; data?: T }
  | { status: 'success'; data: T };

interface Settled<T> {
  key: string;
  data?: T;
  error?: unknown;
  ok: boolean;
}

/**
 * Ejecuta una promesa cuando cambia `key` e ignora respuestas viejas (evita datos cruzados al
 * cambiar filtros rápido). Mientras carga conserva los datos anteriores (sin parpadeos).
 */
export function useAsync<T>(key: string, load: () => Promise<T>) {
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<Settled<T> | null>(null);
  const requestKey = `${key}#${attempt}`;
  const run = useEffectEvent(load);

  useEffect(() => {
    let active = true;
    run()
      .then((data) => active && setSettled({ key: requestKey, data, ok: true }))
      .catch((error: unknown) => active && setSettled({ key: requestKey, error, ok: false }));
    return () => {
      active = false;
    };
  }, [requestKey]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  let state: AsyncState<T>;
  if (settled?.key !== requestKey) state = { status: 'loading', data: settled?.data };
  else if (settled.ok) state = { status: 'success', data: settled.data as T };
  else state = { status: 'error', error: settled.error };

  return { state, retry };
}
