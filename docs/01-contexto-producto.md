# 01 · Contexto del Producto

## Objetivo de negocio

- Showroom virtual 24/7 de apartamentos en **Medellín** (y área metropolitana).
- KPI principal: **leads calificados** (formulario + clic a WhatsApp/llamada).
- KPIs secundarios: vistas de detalle, uso de filtros, clics en mapa.
- Cada feature debe justificar: mostrar inmuebles, generar leads o facilitar contacto.

## Alcance del MVP (frontend)

- Catálogo de inmuebles con filtros (precio, habitaciones, barrio/comuna, venta/arriendo).
- Ficha de detalle: galería, características, precio en COP, ubicación en mapa.
- Mapa con la ubicación de los inmuebles en Medellín.
- Captura de leads: formulario con consentimiento (Ley 1581/2012 Habeas Data) + CTA WhatsApp.
- Datos simulados (mock) vía Capa de Servicios; sin backend real todavía.

## Fuera de alcance (MVP)

- Panel de administración, login de usuarios, pagos, tours 3D.

## Stack

- Frontend: Vite 8 + React 19 + TypeScript 7 (strict) + Tailwind CSS v4.
- Calidad: Oxlint (linter) + Prettier (formato, con orden de clases Tailwind).
- Routing: react-router-dom · Iconos: lucide-react · Formularios: react-hook-form + zod.
- Futuro backend: Python (API REST, FastAPI propuesto) + base de datos relacional.

## Escalabilidad

- El frontend solo consume interfaces de servicio; cambiar mock → API Python = cambiar implementación, no componentes.
- Contratos de datos definidos en `src/types` (fuente de verdad del dominio).

## Modelo de trabajo

- Desarrollo estricto por fases; no se avanza sin aprobación explícita.
- Decisiones de arquitectura/diseño importantes se consultan con opciones.
- Cada respuesta cierra con "Resumen de lo implementado" + "Siguientes pasos".
- Estos `docs/*.md` son la memoria del proyecto: leerlos al iniciar cada sesión.

## Roadmap de fases (tentativo)

- [x] F1 · Entorno, memoria y arquitectura.
- [x] F2 · Tipos de dominio + Capa de Servicios simulada.
- [x] F3 · Layout, routing y sistema de diseño base (dirección B "Medellín cálida").
- [x] F4 · Catálogo + filtros + destacados en inicio.
- [x] F5 · Ficha del inmueble + Google Maps.
- [x] F6 · Captura de leads (formulario + WhatsApp).
- [x] F7 · Calidad: SEO, performance, accesibilidad, seguridad de despliegue (ver `docs/05-checklist-despliegue.md`).
- [x] F8 · Autenticación y roles (admin / user) — **modo demo**.
- [ ] F9 · Agendamiento de visitas (user) — modo demo.
- [ ] F10 · Agenda del administrador — modo demo.
- [ ] F11 · Dashboard de KPIs del administrador — modo demo.
- [ ] ~~Backend FastAPI + PostgreSQL~~ → reemplazado por Java 25 + Spring Boot 4 + PostgreSQL (2026-12-08).

### Roadmap del backend (detalle en `docs/plan-backend.md`)

- [x] B0 · Diagnóstico y plan (2026-12-08): monolito modular + Lambda, carpetas `frontend/` + `backend/`, Maven, rate limit en memoria.
- [ ] B1 · Backend base (Spring Boot, PostgreSQL, Flyway, OpenAPI, errores) — en curso.
- [ ] B2 · Seguridad (OWASP): JWT, roles, BCrypt, CORS, rate limit.
- [ ] B3 · Conectar el frontend (3a), visitas del usuario (3b), agenda del admin (3c).
- [ ] B4 · Dashboard con SQL avanzado y optimización.
- [ ] B5 · Pruebas y CI/CD.
- [ ] B6 · Eventos (SQS + Lambda en LocalStack).
- [ ] B7 · Despliegue en AWS con costo mínimo.
- [ ] B8 · Kubernetes local (opcional).

Detalle de F8–F11: `docs/06-prompt-fase-8-en-adelante.md`. Historial de cambios: `docs/07-bitacora.md`.

## Decisiones tomadas

- Diseño: dirección B "Medellín cálida" (ver `docs/04-sistema-diseno.md`).
- Mapas: **Google Maps** (librería `@vis.gl/react-google-maps`, se instala en F5). Centro inicial: Medellín (lat 6.2442, lng -75.5812, zoom 13); al haber inmuebles, ajustar a sus marcadores. Requiere API key de Google Cloud con facturación activa; capa gratuita ~10.000 cargas/mes por SKU Essentials.
- **Arquitectura de F8–F11 (decidido 2026-11-09):**
  - Objetivo: **opción A**, backend propio FastAPI + PostgreSQL (SQLite opcional en desarrollo), según `docs/02`.
  - Ahora: **opción C, demo local sobre el mock**. El producto aún no está vendido; la prioridad es mostrarlo a clientes.
  - Los contratos (`src/types` + DTO snake_case) se diseñan para la API de A, para conectar el backend sin rehacer pantallas.
  - La demo NO es segura ni publicable: banner "DEMO", credenciales solo de demostración y build de producción bloqueado con el mock activo.
  - Descartada B (Supabase): choca con `docs/02` (sesión en `localStorage`, bcrypt, rate limit no configurable por IP + cuenta) y saca la lógica de Python.
- Control de versiones: GitHub `jeyson4013/inmobiliaria-portafolio`, rama `main`.
- **Backend (decidido 2026-12-08):** **Java 25 + Spring Boot 4 + PostgreSQL**; reemplaza la opción FastAPI. Ver `docs/plan-backend.md`.

## Decisiones pendientes

- Hosting de producción (Netlify / Cloudflare Pages / Vercel) y dominio.

- Nombre real de la marca, logo, número de WhatsApp, correo y datos legales (política de datos).
