import { CalendarCheck, FlaskConical, ShieldCheck } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { PageMeta } from '@/components/layout/PageMeta';
import { Container } from '@/components/ui/Container';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/features/auth/authContext';
import { AuthPageLayout } from '@/features/auth/components/AuthPageLayout';
import { RegisterForm } from '@/features/auth/components/RegisterForm';
import { useAuthRedirect } from '@/features/auth/useAuthRedirect';
import { RETURN_PARAM } from '@/utils/safeRedirect';

const BENEFITS = [
  {
    icon: CalendarCheck,
    title: 'Agenda visitas en línea',
    text: 'Elige el día y la hora que te sirven, sin llamadas.',
  },
  {
    icon: ShieldCheck,
    title: 'Tus datos protegidos',
    text: 'Solo los usamos para coordinar tus visitas (Ley 1581 de 2012).',
  },
];

/** Literal local: el aviso solo existe en la demo (se elimina del bundle de producción). */
const SHOW_DEMO_NOTICE = import.meta.env.VITE_USE_MOCK !== 'false';

export function RegisterPage() {
  const { status, user } = useAuth();
  const { go, target, requested } = useAuthRedirect();
  const loginLink = requested
    ? `/ingresar?${RETURN_PARAM}=${encodeURIComponent(requested)}`
    : '/ingresar';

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
      <PageMeta title="Crear cuenta" description="Crea tu cuenta para agendar visitas." noIndex />
      <AuthPageLayout
        title="Crea tu cuenta"
        intro="Toma menos de un minuto."
        aside={BENEFITS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-2">
            <Icon aria-hidden="true" className="size-6 text-montana" />
            <h2 className="text-xl">{title}</h2>
            <p className="text-tierra">{text}</p>
          </div>
        ))}
      >
        {SHOW_DEMO_NOTICE && (
          <p className="mb-6 flex gap-2 rounded-lg border-2 border-dashed border-montana bg-montana-100/50 p-4 text-sm">
            <FlaskConical aria-hidden="true" className="size-5 shrink-0 text-montana" />
            <span>
              <strong>Esto es una demostración:</strong> usa datos ficticios. Lo que escribas se
              guarda solo en este navegador y se borra con «Reiniciar demo».
            </span>
          </p>
        )}
        <RegisterForm onSuccess={go} />
        <p className="mt-6 text-tierra">
          ¿Ya tienes cuenta?{' '}
          <Link to={loginLink} className="font-bold text-bosque underline">
            Ingresa
          </Link>
        </p>
      </AuthPageLayout>
    </>
  );
}
