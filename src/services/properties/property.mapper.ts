import type { Paginated } from '@/types/api';
import type { Property, PropertyFilters, PropertyInput, PropertyUpdate } from '@/types/property';
import type { PropertyDto } from './property.dto';

/** API (snake_case) → dominio (camelCase). Los componentes nunca ven el DTO. */
export function toProperty(dto: PropertyDto): Property {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    description: dto.description,
    operation: dto.operation,
    type: dto.property_type,
    status: dto.status,
    price: dto.price_cop,
    adminFee: dto.admin_fee_cop ?? undefined,
    areaM2: dto.area_m2,
    bedrooms: dto.bedrooms,
    bathrooms: dto.bathrooms,
    parkingSpots: dto.parking_spots,
    stratum: dto.stratum,
    floor: dto.floor ?? undefined,
    yearBuilt: dto.year_built ?? undefined,
    amenities: dto.amenities,
    images: dto.images,
    location: {
      neighborhood: dto.neighborhood,
      commune: dto.commune,
      address: dto.address ?? undefined,
      coordinates: { lat: dto.latitude, lng: dto.longitude },
    },
    isFeatured: dto.is_featured,
    publishedAt: dto.published_at,
  };
}

export function toPaginated(dto: {
  items: PropertyDto[];
  total: number;
  page: number;
  page_size: number;
}): Paginated<Property> {
  return {
    items: dto.items.map(toProperty),
    total: dto.total,
    page: dto.page,
    pageSize: dto.page_size,
    totalPages: Math.max(Math.ceil(dto.total / dto.page_size), 1),
  };
}

/** Dominio → cuerpo de la petición (solo campos presentes). */
export function toPropertyPayload(input: PropertyInput | PropertyUpdate): Record<string, unknown> {
  const { location, type, price, adminFee, areaM2, parkingSpots, yearBuilt, isFeatured, ...rest } =
    input;
  const payload: Record<string, unknown> = {
    ...rest,
    property_type: type,
    price_cop: price,
    admin_fee_cop: adminFee,
    area_m2: areaM2,
    parking_spots: parkingSpots,
    year_built: yearBuilt,
    is_featured: isFeatured,
    neighborhood: location?.neighborhood,
    commune: location?.commune,
    address: location?.address,
    latitude: location?.coordinates.lat,
    longitude: location?.coordinates.lng,
  };
  return Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined));
}

/** Filtros del dominio → query string de la API. */
export function toQuery(f: PropertyFilters): Record<string, string | number | undefined> {
  return {
    operation: f.operation,
    property_type: f.type,
    commune: f.commune,
    min_price: f.minPrice,
    max_price: f.maxPrice,
    min_bedrooms: f.minBedrooms,
    min_bathrooms: f.minBathrooms,
    q: f.query,
    sort_by: f.sortBy,
    page: f.page,
    page_size: f.pageSize,
  };
}
