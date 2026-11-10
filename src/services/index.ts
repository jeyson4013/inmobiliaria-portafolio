import { env, USE_MOCK } from '@/config/env';
import type { IAuditLogService } from './admin/auditLog.service';
import { MockAuditLogService } from './admin/auditLog.mock';
import { MockAuthService } from './auth/auth.mock';
import type { IAuthService } from './auth/auth.service';
import { TokenStore } from './auth/tokenStore';
import type { IDemoService } from './demo/demo.service';
import { MockDemoService } from './demo/demo.mock';
import { MockBackend } from './demo/mockBackend';
import { ApiError } from './http/apiError';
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

export const propertyService: IPropertyService = USE_MOCK
  ? new MockPropertyService()
  : new HttpPropertyService(http);

export const leadService: ILeadService = USE_MOCK
  ? new MockLeadService()
  : new HttpLeadService(http);

/** Access token en memoria, compartido por todos los servicios (cabecera Authorization en la API). */
const tokenStore = new TokenStore();

/**
 * Auth, bitácora y demo: por ahora SOLO existe el modo demo (decisión 2026-11-09, docs/01).
 * Sin mock, cada llamada falla de forma explícita hasta que exista el backend FastAPI (opción A).
 */
function pendingBackend<T extends object>(name: string): T {
  return new Proxy({} as T, {
    get: () => () =>
      Promise.reject(
        new ApiError('SERVER', `${name}: pendiente del backend FastAPI`, { status: 501 }),
      ),
  });
}

interface SessionServices {
  auth: IAuthService;
  auditLog: IAuditLogService;
  demo: IDemoService;
}

function createDemoServices(): SessionServices {
  const backend = new MockBackend();
  return {
    auth: new MockAuthService(backend, tokenStore),
    auditLog: new MockAuditLogService(backend, tokenStore),
    demo: new MockDemoService(backend, tokenStore),
  };
}

// USE_MOCK es un literal en el build: con VITE_USE_MOCK=false, createDemoServices (y las
// credenciales de demo) quedan sin referencias y se eliminan del bundle.
const sessionServices: SessionServices = USE_MOCK
  ? createDemoServices()
  : {
      auth: pendingBackend<IAuthService>('authService'),
      auditLog: pendingBackend<IAuditLogService>('auditLogService'),
      demo: pendingBackend<IDemoService>('demoService'),
    };

export const authService = sessionServices.auth;
export const auditLogService = sessionServices.auditLog;
export const demoService = sessionServices.demo;

export { ApiError, getUserMessage, isApiError } from './http/apiError';
export type { IPropertyService } from './properties/property.service';
export type { ILeadService } from './leads/lead.service';
export type { IAuthService } from './auth/auth.service';
export type { IAuditLogService } from './admin/auditLog.service';
export type { IDemoService } from './demo/demo.service';
export {
  leadFormSchema,
  leadInputSchema,
  type LeadFormInput,
  type LeadFormOutput,
} from './leads/lead.schema';
export {
  loginInputSchema,
  registerFormSchema,
  type LoginFormInput,
  type LoginFormOutput,
  type RegisterFormInput,
  type RegisterFormOutput,
} from './auth/auth.schema';
export { checkPassword, PASSWORD_MIN, type PasswordCheck } from './auth/passwordPolicy';
