import { z } from 'zod';
import type { Lead, LeadInput } from '@/types/lead';
import type { HttpClient } from '../http/httpClient';
import { parseResponse } from '../http/parseResponse';
import type { ILeadService } from './lead.service';

const leadCreatedDtoSchema = z.object({ id: z.string(), created_at: z.string() });

/** Envía el lead a la API en Python. Los datos personales van en el BODY, nunca en la URL. */
export class HttpLeadService implements ILeadService {
  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  async create(input: LeadInput): Promise<Lead> {
    const data = await this.http.request('/leads', {
      method: 'POST',
      body: {
        full_name: input.fullName,
        phone: input.phone,
        email: input.email,
        message: input.message,
        property_id: input.propertyId,
        source: input.source,
        consent_accepted: input.consentAccepted,
      },
    });
    const dto = parseResponse(leadCreatedDtoSchema, data);
    return { ...input, id: dto.id, createdAt: dto.created_at };
  }
}
