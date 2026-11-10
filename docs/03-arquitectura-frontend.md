# 03 · Arquitectura Frontend

## Reglas de modularidad (cero monolitos)

- Un componente = una responsabilidad. Referencia: < 150 líneas; si crece, dividir.
- Componentes de UI **no** hacen fetch: reciben datos por props.
- Lógica de estado/datos en hooks (`useProperties`, `useLeadForm`).
- Las páginas (`pages/`) solo componen features; sin lógica de negocio.
- Organización por feature (`features/properties`, `features/leads`) + `components/ui` reutilizable.
- Imports absolutos con alias `@/` (ej. `@/services/...`).

## Tipado estricto (TypeScript)

- `strict: true` + `noUncheckedIndexedAccess: true`.
- Prohibido `any`; usar `unknown` + narrowing. Oxlint lo bloquea (`typescript/no-explicit-any`, `react/no-danger`).
- Tipos de dominio en `src/types/` = contrato único con el backend.
- Uniones literales para valores cerrados (`'venta' | 'arriendo'`).
- Datos externos validados con `zod` en la frontera (servicios), no en componentes.

## Capa de Servicios (Service Layer)

- Los componentes/hooks dependen de una **interfaz**, nunca de la implementación:
  - `IPropertyService`: `list(filters)`, `getById(id)`, `create`, `update`, `remove`.
  - `ILeadService`: `create(lead)`.
- Dos implementaciones por servicio:
  - `*.mock.ts`: datos en memoria, `Promise` + latencia simulada (300–800 ms) y errores simulados.
  - `*.http.ts`: llamadas reales a la API Python (fase futura).
- Selección por variable de entorno `VITE_USE_MOCK=true|false` en `services/index.ts`.
- **F8–F11 en modo demo (decidido 2026-11-09):**
  - Auth, visitas, agenda y KPIs se implementan primero como `*.mock.ts`, con persistencia en `localStorage` (excepción de `docs/02`).
  - Sus interfaces y DTOs replican la futura API FastAPI: rutas `/api/v1/...`, snake_case y códigos 401/403/409/429 mapeados a `ApiError`.
  - Pasar a la opción A = escribir `*.http.ts` + backend; las pantallas no cambian.
  - Las reglas de negocio (franjas, doble reserva, límites) se repiten en el mock para que la demo se comporte como la real. Su fuente de verdad será el backend.
- `httpClient` único (fetch envuelto): base URL, timeout, manejo de errores tipado (`ApiError`).
- **Adapters/mappers**: API (`snake_case`) → dominio (`camelCase`). Los componentes nunca ven el DTO.
- Respuestas tipadas: `Promise<T>` y listados `Paginated<T>`.

## Estados de UI obligatorios

- Todo dato asíncrono contempla: `loading`, `error`, `empty`, `success`.

## Convenciones

- Componentes `PascalCase.tsx`; hooks `useCamelCase.ts`; servicios `camelCase.service.ts`.
- Moneda: formatear COP con `Intl.NumberFormat('es-CO')`.
- Accesibilidad: HTML semántico, `alt` en imágenes, foco visible.
- Formato con Prettier (+ plugin Tailwind para ordenar clases).

## Estructura de carpetas

```
src/
├─ app/            # router.tsx (rutas)
├─ App.tsx         # RouterProvider
├─ assets/         # imágenes estáticas, logo
├─ components/
│  ├─ ui/          # Button, Input, Badge, Card, Spinner
│  └─ layout/      # Header, Footer, MainLayout
├─ features/
│  ├─ properties/  # components/, hooks/ (catálogo, filtros, detalle, mapa)
│  └─ leads/       # components/, hooks/ (formulario, CTA WhatsApp)
├─ pages/          # HomePage, PropertiesPage, PropertyDetailPage, ContactPage, NotFoundPage
├─ services/
│  ├─ http/        # httpClient.ts, apiError.ts, parseResponse.ts (zod)
│  ├─ properties/  # .service.ts (interfaz), .mock.ts, .http.ts, .dto.ts, .mapper.ts, .filters.ts
│  ├─ leads/       # .service.ts, .mock.ts, .http.ts, lead.schema.ts (zod, reutilizable en formulario)
│  ├─ mockUtils.ts # latencia, errores simulados, clone
│  └─ index.ts     # ÚNICO selector mock/http + exports públicos
├─ mocks/data/     # inmuebles de ejemplo en Medellín
├─ types/          # property.ts, lead.ts, api.ts
├─ hooks/          # hooks compartidos (useDebounce...)
├─ utils/          # formatters, constants
├─ config/         # env.ts (lectura tipada de import.meta.env)
├─ index.css       # @import "tailwindcss"
└─ main.tsx
```

## Implementado en Fase 2 (referencia rápida)

- Importar servicios SIEMPRE desde `@/services` (nunca la implementación directa).
- `propertyService`: `list(filters)`, `getById`, `getBySlug`, `getFeatured(limit)`, `create`, `update`, `remove`.
- `leadService.create(input)`: valida con `leadInputSchema`, normaliza celular (+57) y email, rate limit 5/hora.
- Errores: siempre `ApiError` (`code`, `fieldErrors`, `retryAfterSeconds`); mostrar con `getUserMessage(err)`.
- Mock: oculta inmuebles `vendido`/`arrendado`; `pageSize` máx. 50; latencia 300–800 ms.
- Variables (`.env.example`): `VITE_USE_MOCK`, `VITE_API_BASE_URL`, `VITE_MOCK_ERROR_RATE`.
- Contrato API Python: ver `property.dto.ts` (snake_case) — es la especificación para el backend.
- Fotos del mock: picsum.photos (marcadores); reemplazar por fotos reales.

## Implementado en Fase 3

- Rutas en `src/app/router.tsx` con `MainLayout` (Header + Footer + WhatsApp flotante + ScrollRestoration).
- Datos de marca y contacto: `src/config/site.ts` (único lugar para cambiarlos). WhatsApp vía `VITE_WHATSAPP_NUMBER`.
- Enlaces WhatsApp: `buildWhatsAppUrl(message)` en `src/utils/whatsapp.ts` (nunca incluir datos personales del usuario).
- SEO por página: componente `PageMeta` (React 19 coloca `<title>` y `<meta>` en `<head>`).
- Sistema de diseño: ver `docs/04-sistema-diseno.md`.

## Implementado en Fase 4

- Filtros en la URL (`features/properties/filterParams.ts`): `operacion`, `tipo`, `comuna`, `precioMax`, `habitaciones`, `q`, `orden`, `pagina`. Cada valor se valida con allowlist; lo inválido se ignora.
- Hooks: `usePropertyFilters` (URL ↔ filtros, cambiar filtro vuelve a página 1), `useProperties` (8 por página), `useFeaturedProperties`.
- `hooks/useAsync`: carga con estado derivado, ignora respuestas viejas, conserva datos previos mientras carga y expone `retry`.
- Componentes: `PropertyCard`, `PropertyCardSkeleton`, `PropertyGrid`, `PropertyFiltersPanel`, `SearchInput` (debounce 400 ms), `ResultsToolbar`, `Pagination`, `CatalogResults` (estados de carga, error, vacío y éxito), `FeaturedProperties`.
- Responsive verificado en 320/375/768/1024/1280/1920 px: sin scroll horizontal ni botones con texto partido. Filtros: panel desplegable en < 1024 px y barra lateral fija en escritorio.

## Implementado en Fase 5

- Ruta `/inmuebles/:slug` → `PropertyDetailPage`, con estados de carga (skeleton), error, no encontrado (404 del servicio) y éxito.
- Componentes en `features/properties/components/detail/`:
  - `PropertyGallery`: scroll-snap táctil, miniaturas en ≥ 640 px y flechas del teclado.
  - `PropertyHighlights` y `PropertyAmenities`.
  - `PriceTag`: precio + administración.
  - `PropertyContactCard`: fija en escritorio; WhatsApp «Preguntar» como CTA principal y «Agendar visita» como secundario.
  - `MobileContactBar`: barra fija inferior en < 1024 px; oculta el botón flotante global.
  - `ShareButton`: Web Share API, o copia el enlace como respaldo.
  - `PropertyLocation` y `SimilarProperties`.
- Mapa: `PropertyMap` con `@vis.gl/react-google-maps`, cargado con `React.lazy` (chunk aparte, solo en la ficha).
  - Marcador `AdvancedMarker` con el precio corto (requiere el Map ID).
  - `gestureHandling="cooperative"` para no atrapar el scroll en el celular.
  - `MapFallback` (enlace a Google Maps) si falta la key o la API falla (FAILED / AUTH_FAILURE).
  - Ubicación aproximada (privacidad del propietario) y botón «Cómo llegar».
- Mensaje de WhatsApp con contexto: `buildPropertyMessage(title, url, intent)`.
- Similares: misma operación, primero de la misma comuna (`useSimilarProperties`).

## Implementado en Fase 6

- `features/leads/components/LeadForm.tsx`: react-hook-form + `zodResolver(leadFormSchema)`, validación `onTouched` y foco automático en el primer error.
  - Props: `source`, `propertyId`, `defaultMessage` y `whatsappMessage`.
  - Errores del servidor: VALIDATION se mapea a los campos; RATE_LIMITED muestra los minutos de espera; el resto usa `getUserMessage`.
- `LeadSuccess`: confirmación con el nombre, foco en el título (accesible) y CTA de WhatsApp.
- UI nueva: `TextareaField` y `CheckboxField`. `TextField` acepta `ref` (React 19).
- Ubicaciones: ficha (`#contacto-inmueble`, prellenado con el inmueble; enlace «Prefiero que me llamen» desde la tarjeta) y `/contacto` (2 columnas en escritorio).
- Los campos tienen `scroll-margin-top` para no quedar bajo el header fijo.

## Implementado en Fase 7

- Code splitting por ruta (`lazy` en `src/app/router.tsx`). El inicio va en el paquete principal; el formulario y el mapa van en chunks propios. Barra de progreso al navegar (`useNavigation`).
- `RouteErrorPage` como `errorElement`: errores inesperados o chunks que no cargan tras un despliegue.
- SEO:
  - `PageMeta` (title, description, canonical, og:*, noindex en 404).
  - `JsonLd` (sin dangerouslySetInnerHTML; escapa `<`) con `agencySchema()` en el inicio y `listingSchema()` en la ficha.
  - `public/robots.txt`, `public/og-image.png` y favicon de marca.
- Seguridad: `security-headers.ts` es la fuente única de CSP y cabeceras.
  - `vite preview` las aplica para probarlas en local.
  - El build genera `dist/_headers` y `dist/_redirects`.
- Accesibilidad: auditoría axe-core (WCAG 2.1 AA + buenas prácticas) en 0 problemas.
  - Landmarks en los botones flotantes.
  - `h2` oculto en los resultados.
  - `dl` válida en la ficha.
  - `StateMessage` con `headingLevel` (h1 en 404).

## Implementado en Fase 8 (auth y roles, modo demo)

- **Contratos:**
  - `src/types/auth.ts`: `User`, `UserRole`, `AuthSession`, `RegisterInput`, `LoginInput`, `AuditLogEntry` y `AUDIT_ACTIONS`.
  - `services/auth/auth.dto.ts`: DTO snake_case, con los endpoints FastAPI documentados en el encabezado del archivo.
- **Servicios** (importar siempre desde `@/services`):
  - `authService` (`IAuthService`): `register`, `login`, `refresh`, `logout`, `me`.
  - `auditLogService` (`IAuditLogService`): `list(page, pageSize)`, solo admin.
  - `demoService` (`IDemoService`): `reset()`, solo en modo demo.
  - Sin mock, los tres responden un error 501 "pendiente del backend FastAPI".
- **"Servidor" simulado** (`services/demo/`):
  - `MockBackend`: autenticación (401), autorización (403), emisión y rotación de sesiones, y bitácora. El reloj es inyectable.
  - `demoDb.ts`: tablas en snake_case validadas con zod. Si los datos están corruptos se vuelven a sembrar. `mutateDemoDb` hace leer-modificar-guardar en un paso síncrono.
  - `demoStorage.ts`: único acceso a `localStorage`, con claves `inmo-demo:v1:*`.
  - `loginThrottle.ts`, `passwordHash.ts`.
  - Los errores que deben **persistir** el intento (rate limit del registro) se devuelven dentro de `mutateDemoDb`, no se lanzan.
- **`TokenStore`:** access token en memoria, compartido por los servicios. El futuro `httpClient` lo leerá para la cabecera `Authorization`.
- **`USE_MOCK`** (`config/env.ts`): literal que Vite reemplaza en el build. Así, con `VITE_USE_MOCK=false` el código de la demo se elimina del bundle (ver docs/02).
- **UI** (`features/auth`):
  - `AuthProvider` y `useAuth` (`authContext.ts`): estado `loading | authenticated | anonymous`, restauración al cargar, renovación 1 min antes del vencimiento y una sola renovación a la vez.
  - `RequireAuth` (con `role` opcional): guard de rutas; muestra `ForbiddenMessage` (403).
  - `LoginForm`, `RegisterForm`, `PasswordRequirements`, `DemoAccounts`, `UserMenu`, `MobileAccountLinks` y `AuthPageLayout`.
  - `useAuthRedirect`: aplica `?volver=` con `getSafeRedirect` y `homeFor(user)`.
- **Admin** (`pages/admin`, carga diferida): `AdminLayout` (menú lateral en escritorio y fila desplazable en el celular), `AdminHomePage` y `AuditLogPage` con `features/admin/components/AuditLogList` (tabla desde `md`, tarjetas en el celular).
- **`features/demo/DemoBanner`:** franja fija dentro del header con "Reiniciar demo".
- **Pruebas** (Vitest + Testing Library + jsdom; `npm test`, `npm run test:watch`):
  - Helper `src/test/demoServices.ts`: servicios aislados con reloj controlable.
  - En modo `test`, `simulateLatency` y `maybeFail` no actúan (resultados deterministas).
