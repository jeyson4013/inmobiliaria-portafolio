import { mockProperties } from '@/mocks/data/properties';
import type { Paginated } from '@/types/api';
import type { Property, PropertyFilters, PropertyInput, PropertyUpdate } from '@/types/property';
import { slugify } from '@/utils/text';
import { ApiError } from '../http/apiError';
import { clone, maybeFail, simulateLatency } from '../mockUtils';
import { applyFilters } from './property.filters';
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, type IPropertyService } from './property.service';

/** Implementación en memoria. Se reinicia al recargar la página. */
export class MockPropertyService implements IPropertyService {
  private db: Property[] = clone(mockProperties);

  private async simulate(): Promise<void> {
    await simulateLatency();
    maybeFail();
  }

  private findOrThrow(predicate: (p: Property) => boolean): Property {
    const found = this.db.find(predicate);
    if (!found) throw new ApiError('NOT_FOUND', 'Inmueble no encontrado', { status: 404 });
    return found;
  }

  async list(filters: PropertyFilters = {}): Promise<Paginated<Property>> {
    await this.simulate();
    const pageSize = Math.min(Math.max(filters.pageSize ?? DEFAULT_PAGE_SIZE, 1), MAX_PAGE_SIZE);
    const visible = this.db.filter((p) => p.status === 'disponible' || p.status === 'reservado');
    const filtered = applyFilters(visible, filters);
    const totalPages = Math.max(Math.ceil(filtered.length / pageSize), 1);
    const page = Math.min(Math.max(filters.page ?? 1, 1), totalPages);
    const start = (page - 1) * pageSize;
    return clone({
      items: filtered.slice(start, start + pageSize),
      total: filtered.length,
      page,
      pageSize,
      totalPages,
    });
  }

  async getById(id: string): Promise<Property> {
    await this.simulate();
    return clone(this.findOrThrow((p) => p.id === id));
  }

  async getBySlug(slug: string): Promise<Property> {
    await this.simulate();
    return clone(this.findOrThrow((p) => p.slug === slug));
  }

  async getFeatured(limit = 6): Promise<Property[]> {
    await this.simulate();
    const featured = this.db.filter((p) => p.isFeatured && p.status === 'disponible');
    return clone(applyFilters(featured, { sortBy: 'recent' }).slice(0, limit));
  }

  async create(input: PropertyInput): Promise<Property> {
    await this.simulate();
    const id = crypto.randomUUID();
    const created: Property = {
      ...clone(input),
      id,
      slug: `${slugify(input.title)}-${id.slice(0, 6)}`,
      publishedAt: new Date().toISOString(),
    };
    this.db.push(created);
    return clone(created);
  }

  async update(id: string, changes: PropertyUpdate): Promise<Property> {
    await this.simulate();
    const current = this.findOrThrow((p) => p.id === id);
    const updated: Property = { ...current, ...clone(changes), id: current.id };
    this.db = this.db.map((p) => (p.id === id ? updated : p));
    return clone(updated);
  }

  async remove(id: string): Promise<void> {
    await this.simulate();
    this.findOrThrow((p) => p.id === id);
    this.db = this.db.filter((p) => p.id !== id);
  }
}
