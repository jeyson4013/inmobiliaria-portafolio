import { z } from 'zod';
import type { Lead, LeadInput } from '@/types/lead';
import { ApiError } from '../http/apiError';
import { maybeFail, simulateLatency } from '../mockUtils';
import { leadInputSchema } from './lead.schema';
import type { ILeadService } from './lead.service';

const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 }; // 5 leads/hora (docs/02)

/** Simula el backend: valida, aplica rate limiting y "guarda" en memoria. */
export class MockLeadService implements ILeadService {
  private readonly leads: Lead[] = [];
  private submissions: number[] = [];

  private enforceRateLimit(now: number): void {
    this.submissions = this.submissions.filter((t) => now - t < RATE_LIMIT.windowMs);
    if (this.submissions.length >= RATE_LIMIT.max) {
      const oldest = this.submissions[0] ?? now;
      const retryAfterSeconds = Math.ceil((RATE_LIMIT.windowMs - (now - oldest)) / 1000);
      throw new ApiError('RATE_LIMITED', 'Límite de envíos alcanzado', {
        status: 429,
        retryAfterSeconds,
      });
    }
  }

  async create(input: LeadInput): Promise<Lead> {
    await simulateLatency(500, 1000);
    maybeFail();

    const parsed = leadInputSchema.safeParse(input);
    if (!parsed.success) {
      throw new ApiError('VALIDATION', 'Datos inválidos', {
        status: 422,
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      });
    }

    const now = Date.now();
    this.enforceRateLimit(now);
    this.submissions.push(now);

    const lead: Lead = {
      ...parsed.data,
      id: crypto.randomUUID(),
      createdAt: new Date(now).toISOString(),
    };
    this.leads.push(lead); // Sin console.log: nunca exponer datos personales.
    return structuredClone(lead);
  }
}
