import { PageMeta } from '@/components/layout/PageMeta';
import { JsonLd } from '@/components/seo/JsonLd';
import { agencySchema } from '@/components/seo/structuredData';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { WhatsAppButton } from '@/features/leads/components/WhatsAppButton';
import { FeaturedProperties } from '@/features/properties/components/FeaturedProperties';
import { COMMUNES } from '@/types/property';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Apartamentos en venta y arriendo en Medellín"
        description="Encuentra apartamento en El Poblado, Laureles, Belén y más barrios de Medellín. Fotos, precio, ubicación y asesoría por WhatsApp."
      />

      <JsonLd data={agencySchema()} />

      <section className="bg-white">
        <Container className="py-10 sm:py-20">
          <h1 className="max-w-5xl text-[2.5rem] font-extrabold sm:text-6xl lg:text-7xl">
            Tu próximo hogar en Medellín, cerca de lo que te importa
          </h1>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="max-w-xl text-lg text-tierra sm:text-xl">
                Apartamentos en venta y arriendo con fotos, precio y ubicación claros. Cuando uno te
                guste, agenda la visita por WhatsApp.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink to="/inmuebles?operacion=venta" size="lg" className="w-full sm:w-auto">
                  Quiero comprar
                </ButtonLink>
                <ButtonLink
                  to="/inmuebles?operacion=arriendo"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Quiero arrendar
                </ButtonLink>
              </div>
            </div>

            <nav aria-labelledby="titulo-barrios" className="rounded-2xl bg-niebla p-6">
              <h2 id="titulo-barrios" className="text-xl">
                Busca por comuna
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {COMMUNES.map((commune) => (
                  <li key={commune}>
                    <ButtonLink
                      to={`/inmuebles?comuna=${encodeURIComponent(commune)}`}
                      variant="ghost"
                      className="bg-white ring-1 ring-linea"
                    >
                      {commune}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </section>

      <FeaturedProperties />

      <Container className="pb-4">
        <div className="flex flex-col items-stretch gap-6 rounded-2xl bg-bosque p-6 text-white sm:items-start sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl text-white sm:text-3xl">¿No sabes por dónde empezar?</h2>
            <p className="mt-2 max-w-xl text-white/80">
              Cuéntanos qué buscas y un asesor te envía opciones que se ajusten a tu presupuesto.
            </p>
          </div>
          <WhatsAppButton size="lg" label="Hablar con un asesor" className="w-full sm:w-auto" />
        </div>
      </Container>
    </>
  );
}
