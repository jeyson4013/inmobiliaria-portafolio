import { PageHeader } from '@/components/layout/PageHeader';
import { PageMeta } from '@/components/layout/PageMeta';
import { Container } from '@/components/ui/Container';
import { site } from '@/config/site';

/**
 * Plantilla base de la política (Ley 1581 de 2012 y Decreto 1377 de 2013).
 * ⚠️ TODO(usuario): completar datos reales y hacerla revisar por un abogado antes de publicar.
 */
const SECTIONS = [
  {
    title: 'Responsable del tratamiento',
    body: `${site.name} [razón social y NIT], con domicilio en ${site.city}. Correo: ${site.email}.`,
  },
  {
    title: 'Datos que recolectamos',
    body: 'Nombre, número de celular, correo electrónico y el mensaje que nos envías al pedir información de un inmueble.',
  },
  {
    title: 'Para qué los usamos',
    body: 'Para contactarte sobre los inmuebles que te interesan, agendar visitas y enviarte opciones similares. No vendemos ni compartimos tus datos con terceros para fines comerciales.',
  },
  {
    title: 'Tus derechos',
    body: 'Puedes conocer, actualizar, rectificar y pedir la eliminación de tus datos, así como revocar tu autorización, escribiéndonos al correo indicado.',
  },
  {
    title: 'Vigencia',
    body: 'Conservamos tus datos mientras sean necesarios para la finalidad descrita o hasta que solicites su eliminación.',
  },
] as const;

export function PrivacyPage() {
  return (
    <>
      <PageMeta title="Política de tratamiento de datos personales" />
      <PageHeader
        title="Política de tratamiento de datos personales"
        intro="Cómo cuidamos la información que nos compartes, según la Ley 1581 de 2012."
      />
      <Container className="max-w-3xl py-12">
        <div className="flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl">{section.title}</h2>
              <p className="mt-2 text-tierra">{section.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
