import { Link, Navigate } from 'react-router-dom';
import { PageMeta } from '@/components/layout/PageMeta';
import { Container } from '@/components/ui/Container';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/features/auth/authContext';
import { AuthPageLayout } from '@/features/auth/components/AuthPageLayout';
import { DemoAccounts } from '@/features/auth/components/DemoAccounts';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { useAuthRedirect } from '@/features/auth/useAuthRedirect';
import { RETURN_PARAM } from '@/utils/safeRedirect';

/**
 * Literal en ESTE módulo (no importado): así el build de producción elimina DemoAccounts y las
 * credenciales de demo. Un valor importado de otro chunk no se puede plegar a constante.
 */
const SHOW_DEMO_ACCOUNTS = import.meta.env.VITE_USE_MOCK !== 'false';

export function LoginPage() {
  const { status, user } = useAuth();
  const { go, target, requested } = useAuthRedirect();
  const registerLink = requested
    ? `/registro?${RETURN_PARAM}=${encodeURIComponent(requested)}`
    : '/registro';

  if (status === 'loading') {
    return (
      <Container className="py-16">
        <Spinner label="Verificando tu sesión…" />
      </Container>
    );
  }
  if (user) return <Navigate to={target(user)} replace />;

  return (
    <>
      <PageMeta title="Ingresar" description="Ingresa a tu cuenta para agendar visitas." noIndex />
      <AuthPageLayout
        title="Ingresar"
        intro="Con tu cuenta puedes agendar visitas a los inmuebles y ver tus citas."
        aside={SHOW_DEMO_ACCOUNTS ? <DemoAccounts onSuccess={go} /> : undefined}
      >
        <LoginForm onSuccess={go} />
        <p className="mt-6 text-tierra">
          ¿No tienes cuenta?{' '}
          <Link to={registerLink} className="font-bold text-bosque underline">
            Crea una gratis
          </Link>
        </p>
      </AuthPageLayout>
    </>
  );
}
