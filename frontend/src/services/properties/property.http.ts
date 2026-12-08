import type { Paginated } from '@/types/api';
import type { Property, PropertyFilters, PropertyInput, PropertyUpdate } from '@/types/property';
import { parseResponse } from '../http/parseResponse';
import type { HttpClient } from '../http/httpClient';
import { paginatedPropertyDtoSchema, propertyDtoSchema } from './property.dto';
import { toPaginated, toProperty, toPropertyPayload, toQuery } from './property.mapper';
import type { IPropertyService } from './property.service';

/** Implementación real contra la API en Python (se activa con VITE_USE_MOCK=false). */
export class HttpPropertyService implements IPropertyService {
  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  async list(filters: PropertyFilters = {}): Promise<Paginated<Property>> {
    const data = await this.http.request('/properties', { query: toQuery(filters) });
    return toPaginated(parseResponse(paginatedPropertyDtoSchema, data));
  }

  async getById(id: string): Promise<Property> {
    const data = await this.http.request(`/properties/${encodeURIComponent(id)}`);
    return toProperty(parseResponse(propertyDtoSchema, data));
  }

  async getBySlug(slug: string): Promise<Property> {
    const data = await this.http.request(`/properties/by-slug/${encodeURIComponent(slug)}`);
    return toProperty(parseResponse(propertyDtoSchema, data));
  }

  async getFeatured(limit = 6): Promise<Property[]> {
    const data = await this.http.request('/properties/featured', { query: { limit } });
    return parseResponse(propertyDtoSchema.array(), data).map(toProperty);
  }

  async create(input: PropertyInput): Promise<Property> {
    const data = await this.http.request('/properties', {
      method: 'POST',
      body: toPropertyPayload(input),
    });
    return toProperty(parseResponse(propertyDtoSchema, data));
  }

  async update(id: string, changes: PropertyUpdate): Promise<Property> {
    const data = await this.http.request(`/properties/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: toPropertyPayload(changes),
    });
    return toProperty(parseResponse(propertyDtoSchema, data));
  }

  async remove(id: string): Promise<void> {
    await this.http.request(`/properties/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
}
