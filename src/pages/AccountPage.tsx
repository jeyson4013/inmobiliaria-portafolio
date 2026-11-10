import { CalendarClock } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageMeta } from '@/components/layout/PageMeta';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { StateMessage } from '@/components/ui/StateMessage';
import { useAuth } from '@/features/auth/authContext';

/** /mi-cuenta: datos del cliente y, desde la Fase 9, sus visitas. Protegida por RequireAuth. */
export function AccountPage() {
  const { user } = useAuth();
  if (!user) return null; // RequireAuth garantiza la sesión; esto solo satisface el tipado.

  const firstName = user.fullName.split(' ')[0] ?? user.fullName;
  const rows = [
    ['Nombre', user.fullName],
    ['Correo', user.email],
    ['Celular', user.phone],
    ['Tipo de cuenta', user.role === 'admin' ? 'Administrador' : 'Cliente'],
  ];

  return (
    <>
      <PageMeta title="Mi cuenta" noIndex />
      <PageHeader title={`Hola, ${firstName}`} intro="Aquí gestionas tu cuenta y tus visitas." />
      <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <StateMessage
          icon={CalendarClock}
          title="Aún no tienes visitas agendadas"
          description="Elige un inmueble y agenda tu visita desde su ficha. Aquí verás tus citas."
          action={<ButtonLink to="/inmuebles">Ver inmuebles</ButtonLink>}
        />
        <section
          aria-labelledby="titulo-datos"
          className="rounded-2xl bg-white p-5 ring-1 ring-linea sm:p-6"
        >
          <h2 id="titulo-datos" className="text-xl">
            Tus datos
          </h2>
          <dl className="mt-4 flex flex-col gap-3">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-tierra">{label}</dt>
                <dd className="font-bold break-all">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </>
  );
}
