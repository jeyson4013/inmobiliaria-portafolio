import { Clock, Mail, MessageCircle } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageMeta } from '@/components/layout/PageMeta';
import { Container } from '@/components/ui/Container';
import { site } from '@/config/site';
import { LeadForm } from '@/features/leads/components/LeadForm';
import { WhatsAppButton } from '@/features/leads/components/WhatsAppButton';

export function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contacto"
        description="Habla con un asesor inmobiliario en Medellín por WhatsApp o correo."
      />
      <PageHeader
        title="Hablemos de tu próximo hogar"
        intro="La forma más rápida es WhatsApp: te respondemos en horario de oficina y podemos agendar visitas el mismo día."
      >
        <WhatsAppButton size="lg" className="w-full sm:w-auto" />
      </PageHeader>

      <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <section
          aria-labelledby="titulo-formulario"
          className="rounded-2xl bg-white p-5 ring-1 ring-linea sm:p-8"
        >
          <h2 id="titulo-formulario" className="text-2xl sm:text-3xl">
            Cuéntanos qué buscas
          </h2>
          <p className="mt-2 mb-6 text-tierra">
            Te enviamos opciones que se ajusten a tu presupuesto y agendamos las visitas por ti.
          </p>
          <LeadForm source="formulario_contacto" />
        </section>

        <aside
          aria-label="Otros canales"
          className="grid content-start gap-8 sm:grid-cols-3 lg:grid-cols-1"
        >
          <div className="flex flex-col gap-2">
            <MessageCircle aria-hidden="true" className="size-6 text-montana" />
            <h2 className="text-xl">WhatsApp</h2>
            <p className="text-tierra">{site.phoneDisplay}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Mail aria-hidden="true" className="size-6 text-montana" />
            <h2 className="text-xl">Correo</h2>
            <a href={`mailto:${site.email}`} className="text-tierra underline hover:text-bosque">
              {site.email}
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <Clock aria-hidden="true" className="size-6 text-montana" />
            <h2 className="text-xl">Horario</h2>
            <p className="text-tierra">{site.schedule}</p>
          </div>
        </aside>
      </Container>
    </>
  );
}
