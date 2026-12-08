import { ShieldX } from 'lucide-react';
import { PageMeta } from '@/components/layout/PageMeta';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { StateMessage } from '@/components/ui/StateMessage';

/** 403: la cuenta no tiene permiso. No muestra ni carga nada del área protegida. */
export function ForbiddenMessage() {
  return (
    <>
      <PageMeta title="Sin permiso" noIndex />
      <Container className="py-16">
        <StateMessage
          headingLevel="h1"
          icon={ShieldX}
          tone="error"
          title="No tienes permiso para ver esta página"
          description="Esta sección es solo para el equipo de la inmobiliaria. Si crees que es un error, escríbenos."
          action={<ButtonLink to="/mi-cuenta">Ir a mi cuenta</ButtonLink>}
        />
      </Container>
    </>
  );
}
