import { Home, RefreshCw } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { PageMeta } from '@/components/layout/PageMeta';
import { JsonLd } from '@/components/seo/JsonLd';
import { listingSchema } from '@/components/seo/structuredData';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { StateMessage } from '@/components/ui/StateMessage';
import { MobileContactBar } from '@/features/properties/components/detail/MobileContactBar';
import { PropertyAmenities } from '@/features/properties/components/detail/PropertyAmenities';
import { PropertyContactCard } from '@/features/properties/components/detail/PropertyContactCard';
import { PropertyDetailSkeleton } from '@/features/properties/components/detail/PropertyDetailSkeleton';
import { PropertyGallery } from '@/features/properties/components/detail/PropertyGallery';
import { PropertyHighlights } from '@/features/properties/components/detail/PropertyHighlights';
import { PropertyLocation } from '@/features/properties/components/detail/PropertyLocation';
import { PriceTag } from '@/features/properties/components/detail/PriceTag';
import { SimilarProperties } from '@/features/properties/components/detail/SimilarProperties';
import { LeadForm } from '@/features/leads/components/LeadForm';
import { useProperty } from '@/features/properties/hooks/useProperty';
import { OPERATION_LABELS, PROPERTY_TYPE_LABELS } from '@/features/properties/labels';
import { getUserMessage, isApiError } from '@/services';
import { formatArea, formatCOP } from '@/utils/format';
import { buildPropertyMessage } from '@/utils/whatsapp';

export function PropertyDetailPage() {
  const { slug = '' } = useParams();
  const { state, retry } = useProperty(slug);

  if (state.status === 'loading') return <PropertyDetailSkeleton />;

  if (state.status === 'error') {
    const notFound = isApiError(state.error) && state.error.code === 'NOT_FOUND';
    return (
      <Container className="py-12">
        <PageMeta
          title={notFound ? 'Inmueble no encontrado' : 'Error al cargar el inmueble'}
          noIndex
        />
        <StateMessage
          headingLevel="h1"
          tone={notFound ? 'neutral' : 'error'}
          icon={notFound ? Home : RefreshCw}
          title={notFound ? 'Este inmueble ya no está publicado' : 'No pudimos cargar el inmueble'}
          description={
            notFound
              ? 'Puede que ya se haya vendido o arrendado. Mira otras opciones disponibles.'
              : getUserMessage(state.error)
          }
          action={
            notFound ? (
              <ButtonLink to="/inmuebles">Ver inmuebles disponibles</ButtonLink>
            ) : (
              <Button onClick={retry}>Intentar de nuevo</Button>
            )
          }
        />
      </Container>
    );
  }

  const p = state.data;
  const url = window.location.href;
  const summary = `${PROPERTY_TYPE_LABELS[p.type]} en ${OPERATION_LABELS[p.operation].toLowerCase()} en ${p.location.neighborhood}, ${p.location.commune}: ${formatArea(p.areaM2)}, ${p.bedrooms} habitaciones, ${formatCOP(p.price)}.`;

  return (
    <>
      <PageMeta title={p.title} description={summary} image={p.images[0]?.url} />
      <JsonLd data={listingSchema(p, url)} />

      <Container className="py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Inmuebles', to: '/inmuebles' },
            {
              label: p.location.commune,
              to: `/inmuebles?comuna=${encodeURIComponent(p.location.commune)}`,
            },
            { label: p.title },
          ]}
        />
        <h1 className="mt-4 text-[2rem] sm:text-5xl">{p.title}</h1>
        <div className="mt-3 lg:hidden">
          <PriceTag property={p} />
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10">
          <div className="flex min-w-0 flex-col gap-10">
            <PropertyGallery images={p.images} />
            <PropertyHighlights property={p} />
            <section aria-labelledby="titulo-descripcion">
              <h2 id="titulo-descripcion" className="text-2xl">
                Sobre este inmueble
              </h2>
              <p className="mt-3 max-w-prose text-lg">{p.description}</p>
            </section>
            <PropertyAmenities amenities={p.amenities} />
            <PropertyLocation property={p} />
            <section
              id="contacto-inmueble"
              aria-labelledby="titulo-contacto-inmueble"
              className="scroll-mt-24 rounded-2xl bg-white p-5 ring-1 ring-linea sm:p-8"
            >
              <h2 id="titulo-contacto-inmueble" className="text-2xl">
                ¿Prefieres que te llamemos?
              </h2>
              <p className="mt-2 mb-6 text-tierra">
                Déjanos tus datos y un asesor te contacta para resolver dudas o agendar la visita.
              </p>
              <LeadForm
                source="formulario_detalle"
                propertyId={p.id}
                defaultMessage={`Me interesa "${p.title}". Quiero más información.`}
                whatsappMessage={buildPropertyMessage(p.title, url)}
              />
            </section>
          </div>

          <aside aria-label="Precio y contacto" className="hidden lg:block">
            <div className="sticky top-24">
              <PropertyContactCard property={p} url={url} />
            </div>
          </aside>
        </div>

        {/* En móvil la tarjeta va al final del contenido (la barra inferior cubre el acceso rápido) */}
        <div className="mt-10 lg:hidden">
          <PropertyContactCard property={p} url={url} />
        </div>

        <div className="mt-16">
          <SimilarProperties property={p} />
        </div>
      </Container>

      <MobileContactBar property={p} url={url} />
    </>
  );
}
