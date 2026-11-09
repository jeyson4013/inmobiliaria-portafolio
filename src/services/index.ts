import { env } from '@/config/env';
import { createHttpClient } from './http/httpClient';
import { HttpLeadService } from './leads/lead.http';
import { MockLeadService } from './leads/lead.mock';
import type { ILeadService } from './leads/lead.service';
import { HttpPropertyService } from './properties/property.http';
import { MockPropertyService } from './properties/property.mock';
import type { IPropertyService } from './properties/property.service';

/**
 * ÚNICO punto donde se decide mock vs API real.
 * Conectar el backend en Python = poner VITE_USE_MOCK=false. Cero cambios en componentes.
 */
const http = createHttpClient(env.apiBaseUrl);

export const propertyService: IPropertyService = env.useMock
  ? new MockPropertyService()
  : new HttpPropertyService(http);

export const leadService: ILeadService = env.useMock
  ? new MockLeadService()
  : new HttpLeadService(http);

export { ApiError, getUserMessage, isApiError } from './http/apiError';
export type { IPropertyService } from './properties/property.service';
export type { ILeadService } from './leads/lead.service';
export {
  leadFormSchema,
  leadInputSchema,
  type LeadFormInput,
  type LeadFormOutput,
} from './leads/lead.schema';
