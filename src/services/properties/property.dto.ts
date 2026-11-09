import { z } from 'zod';
import {
  AMENITIES,
  COMMUNES,
  OPERATION_TYPES,
  PROPERTY_STATUSES,
  PROPERTY_TYPES,
} from '@/types/property';

/** Forma EXACTA que devolverá la API en Python (snake_case). Se valida antes de usarla. */
export const propertyDtoSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  operation: z.enum(OPERATION_TYPES),
  property_type: z.enum(PROPERTY_TYPES),
  status: z.enum(PROPERTY_STATUSES),
  price_cop: z.number().nonnegative(),
  admin_fee_cop: z.number().nonnegative().nullable(),
  area_m2: z.number().positive(),
  bedrooms: z.number().int().nonnegative(),
  bathrooms: z.number().int().nonnegative(),
  parking_spots: z.number().int().nonnegative(),
  stratum: z.literal([1, 2, 3, 4, 5, 6]),
  floor: z.number().int().nullable(),
  year_built: z.number().int().nullable(),
  amenities: z.array(z.enum(AMENITIES)),
  images: z.array(z.object({ url: z.url(), alt: z.string() })),
  neighborhood: z.string(),
  commune: z.enum(COMMUNES),
  address: z.string().nullable(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  is_featured: z.boolean(),
  published_at: z.string(),
});
export type PropertyDto = z.infer<typeof propertyDtoSchema>;

export const paginatedPropertyDtoSchema = z.object({
  items: z.array(propertyDtoSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  page_size: z.number().int().positive(),
});
