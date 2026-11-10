import { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '@/config/demo';
import type { User } from '@/types/auth';
import { useAuth } from '../authContext';
import { loginErrorMessage } from '../authMessages';

interface DemoAccountsProps {
  onSuccess: (user: User) => void;
}

/** Acceso en un clic para mostrar la demo a clientes. Credenciales FICTICIAS y públicas por diseño. */
export function DemoAccounts({ onSuccess }: DemoAccountsProps) {
  const { login } = useAuth();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const enter = async (email: string) => {
    setBusy(email);
    setError(null);
    try {
      onSuccess(await login({ email, password: DEMO_PASSWORD }));
    } catch (err) {
      setError(loginErrorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  return (
    <section
      aria-labelledby="titulo-demo"
      className="rounded-2xl border-2 border-dashed border-montana bg-montana-100/50 p-5 sm:p-6"
    >
      <div className="flex items-center gap-2">
        <FlaskConical aria-hidden="true" className="size-5 text-montana" />
        <h2 id="titulo-demo" className="text-xl">
          Cuentas de demostración
        </h2>
      </div>
      <p className="mt-2 text-sm text-tierra">
        Datos ficticios para explorar la demo. Contraseña de ambas: <strong>{DEMO_PASSWORD}</strong>
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {DEMO_ACCOUNTS.map((account) => (
          <li key={account.email} className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="min-w-0 flex-1 text-sm break-all">
              <strong>{account.label}:</strong> {account.email}
            </span>
            <Button
              variant="outline"
              disabled={busy !== null}
              onClick={() => enter(account.email)}
              className="w-full sm:w-auto"
            >
              {busy === account.email
                ? 'Ingresando…'
                : `Entrar como ${account.role === 'admin' ? 'admin' : 'usuario'}`}
            </Button>
          </li>
        ))}
      </ul>
      {error && (
        <p role="alert" className="mt-3 text-sm font-bold text-ladrillo">
          {error}
        </p>
      )}
    </section>
  );
}
