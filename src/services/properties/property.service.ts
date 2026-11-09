import type { Paginated } from '@/types/api';
import type { Property, PropertyFilters, PropertyInput, PropertyUpdate } from '@/types/property';

/** Contrato que usan hooks y componentes. Mock y API real lo implementan igual. */
export interface IPropertyService {
  list(filters?: PropertyFilters): Promise<Paginated<Property>>;
  getById(id: string): Promise<Property>;
  getBySlug(slug: string): Promise<Property>;
  getFeatured(limit?: number): Promise<Property[]>;
  create(input: PropertyInput): Promise<Property>;
  update(id: string, changes: PropertyUpdate): Promise<Property>;
  remove(id: string): Promise<void>;
}

export const DEFAULT_PAGE_SIZE = 12;
/** Tope de paginación (igual que el backend): evita consultas masivas. */
export const MAX_PAGE_SIZE = 50;
