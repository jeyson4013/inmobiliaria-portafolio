import { MapPinOff } from 'lucide-react';
import { PageMeta } from '@/components/layout/PageMeta';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { StateMessage } from '@/components/ui/StateMessage';

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Página no encontrada" noIndex />
      <Container className="py-16">
        <StateMessage
          headingLevel="h1"
          icon={MapPinOff}
          title="Esta página no existe"
          description="Puede que el enlace esté mal escrito o que el inmueble ya no esté publicado."
          action={<ButtonLink to="/inmuebles">Ver inmuebles disponibles</ButtonLink>}
        />
      </Container>
    </>
  );
}
