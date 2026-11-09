import type { Lead, LeadInput } from '@/types/lead';

/** Contrato de captura de leads (KPI principal del negocio). */
export interface ILeadService {
  create(input: LeadInput): Promise<Lead>;
}
