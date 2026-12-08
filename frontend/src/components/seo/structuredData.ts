import { site } from '@/config/site';
import type { Property } from '@/types/property';

/** Organización: aparece como negocio inmobiliario local en Google. */
export function agencySchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: `+${site.whatsappNumber}`,
    areaServed: { '@type': 'City', name: 'Medellín' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Medellín',
      addressRegion: 'Antioquia',
      addressCountry: 'CO',
    },
  };
}

const AVAILABILITY: Record<Property['status'], string> = {
  disponible: 'https://schema.org/InStock',
  reservado: 'https://schema.org/LimitedAvailability',
  vendido: 'https://schema.org/SoldOut',
  arrendado: 'https://schema.org/SoldOut',
};

/** Ficha del inmueble como anuncio inmobiliario (precio, área, ubicación aproximada). */
export function listingSchema(p: Property, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: p.title,
    description: p.description,
    url,
    datePosted: p.publishedAt,
    image: p.images.map((img) => img.url),
    offers: {
      '@type': 'Offer',
      price: p.price,
      priceCurrency: 'COP',
      availability: AVAILABILITY[p.status],
      businessFunction:
        p.operation === 'arriendo'
          ? 'http://purl.org/goodrelations/v1#LeaseOut'
          : 'http://purl.org/goodrelations/v1#Sell',
    },
    about: {
      '@type': 'Apartment',
      numberOfRooms: p.bedrooms,
      numberOfBathroomsTotal: p.bathrooms,
      floorSize: { '@type': 'QuantitativeValue', value: p.areaM2, unitCode: 'MTK' },
      address: {
        '@type': 'PostalAddress',
        addressLocality: `${p.location.neighborhood}, Medellín`,
        addressRegion: 'Antioquia',
        addressCountry: 'CO',
      },
    },
  };
}
