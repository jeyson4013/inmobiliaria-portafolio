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

## Decisiones tomadas

- Diseño: dirección B "Medellín cálida" (ver `docs/04-sistema-diseno.md`).
- Mapas: **Google Maps** (librería `@vis.gl/react-google-maps`, se instala en F5). Centro inicial: Medellín (lat 6.2442, lng -75.5812, zoom 13); al haber inmuebles, ajustar a sus marcadores. Requiere API key de Google Cloud con facturación activa; capa gratuita ~10.000 cargas/mes por SKU Essentials.

## Decisiones pendientes

- Hosting de producción (Netlify / Cloudflare Pages / Vercel) y dominio.

- Nombre real de la marca, logo, número de WhatsApp, correo y datos legales (política de datos).
