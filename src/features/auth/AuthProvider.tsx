import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { authService } from '@/services';
import type { AuthSession, LoginInput, RegisterInput } from '@/types/auth';
import { AuthContext, type AuthContextValue } from './authContext';

/** Renueva el access token 1 minuto antes de que venza (vive 15 min). */
const REFRESH_MARGIN_MS = 60_000;

interface SessionState {
  status: AuthContextValue['status'];
  session: AuthSession | null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState>({ status: 'loading', session: null });
  // Una sola renovación a la vez: dos refresh simultáneos con la misma cookie parecerían un robo
  // (reutilización de un token rotado) y el servidor cerraría todas las sesiones.
  const inflight = useRef<Promise<AuthSession> | null>(null);

  const refresh = useCallback(() => {
    inflight.current ??= authService.refresh().finally(() => {
      inflight.current = null;
    });
    return inflight.current;
  }, []);

  const apply = useCallback((session: AuthSession | null) => {
    setState({ status: session ? 'authenticated' : 'anonymous', session });
  }, []);

  // Al cargar la app: restaurar la sesión con la cookie de refresh.
  useEffect(() => {
    refresh().then(apply, () => apply(null));
  }, [refresh, apply]);

  // Renovación automática antes del vencimiento.
  const expiresAt = state.session?.expiresAt;
  useEffect(() => {
    if (!expiresAt) return;
    const delay = Math.max(new Date(expiresAt).getTime() - Date.now() - REFRESH_MARGIN_MS, 5_000);
    const timer = setTimeout(() => refresh().then(apply, () => apply(null)), delay);
    return () => clearTimeout(timer);
  }, [expiresAt, refresh, apply]);

  const login = useCallback(
    async (input: LoginInput) => {
      const session = await authService.login(input);
      apply(session);
      return session.user;
    },
    [apply],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const session = await authService.register(input);
      apply(session);
      return session.user;
    },
    [apply],
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      apply(null); // Aunque falle la red, en este navegador la sesión queda cerrada.
    }
  }, [apply]);

  const value = useMemo<AuthContextValue>(
    () => ({ status: state.status, user: state.session?.user ?? null, login, register, logout }),
    [state, login, register, logout],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
