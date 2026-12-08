# Plan del backend

> **Estado: aprobado (Fase 0 cerrada el 2026-12-08).** Decisiones: D1 = A, D2 = A, D3 = A, D4 = A (sección 3).
> Contexto completo y reglas de trabajo en `docs/prompt-portafolio.md`.

## 1. Diagnóstico del repo (2026-12-08, commit `83f4b83`)

### Lo que ya existe

- **Frontend completo (F1–F8):** Vite 8, React 19, TypeScript 7 estricto, Tailwind 4, zod, React Router 7.
  Calidad: Oxlint sin avisos, 66 pruebas con Vitest y Testing Library, CSP y cabeceras de seguridad.
- **Capa de Servicios** con interfaz + implementación mock + implementación http (`src/services`).
  `property.http.ts` y `lead.http.ts` ya llaman a la API; auth y auditoría responden 501 hasta que exista el backend.
- **Contratos de la API ya escritos:** son la especificación del backend.
  - `src/services/properties/property.dto.ts`: forma del inmueble y de la paginación.
  - `src/services/auth/auth.dto.ts`: endpoints de autenticación y requisitos de seguridad en el encabezado.
  - `src/services/leads/lead.http.ts`: cuerpo del lead.
  - `src/services/http/httpClient.ts`: cómo se leen los errores (`field_errors`, `Retry-After`).
- **Reglas de seguridad** detalladas en `docs/02-reglas-seguridad.md` (escritas para FastAPI; se traducen a Spring abajo).

### Lo que no existe todavía

- Backend, base de datos, Docker, CI (`.github/`), LocalStack.
- Pantallas de agendar visita y "Mis visitas" (antes F9), calendario del admin (F10) y dashboard (F11).
- Registro de eventos de uso (vista de ficha, clic en WhatsApp), necesario para las métricas.

### Contrato que el backend debe respetar

| Tema | Lo que espera el frontend | Cómo se resuelve en Spring Boot |
|---|---|---|
| Formato JSON | `snake_case` | Jackson con estrategia de nombres `SNAKE_CASE` global |
| Prefijo | `/api/v1` | Prefijo común en los controladores |
| Paginación | `{ items, total, page, page_size }`, `page` desde 1, `page_size` máx. 50 | DTO propio `PageResponse<T>`; no exponer el `Page` de Spring |
| Validación | **422** con `field_errors: { campo: [mensajes] }` | Spring responde 400 por defecto → `@RestControllerAdvice` con `ProblemDetail` (RFC 9457) + `field_errors`, estado 422 |
| Campos extra | Registro con `role` → 422 | Rechazar propiedades desconocidas en Jackson (activarlo explícitamente) |
| Rate limit | **429** + cabecera `Retry-After` | Filtro antes del controlador (no calcular el hash de la contraseña si se rechaza) |
| Errores | 401, 403, 404, 409, 422, 429 | Mapeo central en el advice |
| Sesión | Access JWT de 15 min en `Authorization: Bearer`; refresh en cookie `HttpOnly; Secure; SameSite=Strict` con rotación por familias; `X-CSRF-Token` en `/auth/refresh` y `/auth/logout`; 401 genérico en login | Spring Security sin estado + filtro JWT + endpoints de auth propios |
| Catálogo | Filtros `operation`, `property_type`, `commune`, `min_price`, `max_price`, `min_bedrooms`, `min_bathrooms`, `q`, `sort_by` (`recent`, `price_asc`, `price_desc`), `page`, `page_size` | Allowlist de filtros y orden; consultas parametrizadas |
| Inmuebles ocultos | `vendido` y `arrendado` no salen en el catálogo público | Regla en la consulta |
| Lead | `POST /leads` → `{ id, created_at }`; honeypot; 5 por hora | Validación + rate limit; datos personales solo en el body |

### Traducción de `docs/02` (FastAPI → Spring)

- Pydantic → **Bean Validation** (Jakarta) en los DTO de entrada.
- SQLAlchemy → **Spring Data JPA** para el CRUD y **SQL nativo parametrizado** para las métricas.
- Argon2 → **BCrypt** (lo pide el prompt; costo ≥ 12). `docs/02` se actualiza en la Fase 2.
- slowapi + Redis → **Bucket4j** (almacenamiento: decisión D4).

### Hallazgos que cambian el plan

1. **La Fase 3 es grande.** Las pantallas de visitas y el calendario no existen: hay que construirlas, no solo conectarlas.
   Propuesta: dividirla en **3a** (conectar auth, inmuebles, leads y auditoría), **3b** (agendar visita + "Mis visitas")
   y **3c** (calendario del admin).
2. **El dashboard tampoco existe.** La Fase 4 incluye backend (SQL) y pantalla.
3. **Sin eventos no hay métricas.** Hace falta `POST /api/v1/events` (anónimo, sin datos personales) para registrar
   vistas de ficha y clics en WhatsApp. Se agrega en la Fase 3a para que haya datos al llegar a la Fase 4.
4. **Cookie en producción.** Con `SameSite=Strict`, si el frontend vive en un dominio de S3 y la API en otro de
   API Gateway, el navegador no envía la cookie del refresh. Además, el hosting web de S3 solo sirve HTTP. Se resuelve
   en la Fase 7 (por ejemplo, CloudFront con el mismo dominio para el sitio y `/api/*`).
5. **Datos semilla.** Los 12 inmuebles del mock pasan a una migración Flyway de datos de desarrollo, para que la app se vea igual.
6. **Volumen para medir SQL.** Para que `EXPLAIN ANALYZE` muestre diferencias reales con y sin índices se necesitan
   muchos registros (por ejemplo, 100.000 eventos y 10.000 visitas generados con `generate_series` en un script solo de desarrollo).
7. **Fotos.** Siguen en picsum.photos. Subirlas a S3 con URLs prefirmadas queda como mejora opcional.

## 2. Estructura (D1 = A, elegida)

Separar el repo en carpetas por responsabilidad.

```
/
├─ frontend/               # todo el frontend actual (src, public, package.json, vite.config.ts, tsconfig*, ...)
├─ backend/                # Spring Boot (Java 25)
│  ├─ src/main/java/.../   # módulos por dominio (sección 4)
│  ├─ src/main/resources/
│  │  ├─ application.yml   # sin secretos: todo sensible por variables de entorno
│  │  └─ db/migration/     # Flyway: V1__schema.sql, V2__..., R__seed_dev.sql
│  ├─ src/test/java/       # JUnit 5, Mockito, Testcontainers
│  ├─ Dockerfile           # multi-stage, imagen final solo con el JRE
│  └─ .env.example
├─ lambdas/
│  └─ visit-notifier/      # Fase 6: consume el evento "visita agendada" desde SQS
├─ infra/
│  ├─ docker-compose.yml   # postgres + backend + localstack
│  ├─ localstack/          # scripts que crean la cola SQS y la Lambda en local
│  ├─ aws/                 # Fase 7: despliegue y script para apagar/borrar todo
│  └─ k8s/                 # Fase 8 (opcional): manifiestos para kind o minikube
├─ .github/workflows/      # Fase 5: CI de frontend y backend con filtros por carpeta
├─ docs/
├─ CLAUDE.md
└─ README.md
```

- El frontend se mueve con `git mv`, así se conserva su historial.
- Archivos de la raíz que pasan a `frontend/`: `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`,
  `security-headers.ts`, `tsconfig*.json`, `.oxlintrc.json`, `.prettierrc`, `.prettierignore`, `.env.example`, `public/`, `src/`.
- Se quedan en la raíz: `.gitignore`, `.gitattributes`, `.claude/`, `.vscode/`, `docs/`, `CLAUDE.md`, `README.md`.
- Hay que revisar después del movimiento: rutas en `.vscode/settings.json`, el hook de `.claude/` y los comandos de `CLAUDE.md` (se ejecutan dentro de `frontend/`).

Opción B: dejar el frontend en la raíz y agregar `backend/`, `lambdas/` e `infra/`. Menos cambios hoy, pero la raíz
mezcla archivos del frontend con el resto y la CI por carpeta queda menos clara.

## 3. Decisiones (tomadas por el usuario el 2026-12-08)

| # | Decisión | Opciones | Elegida |
|---|---|---|---|
| D1 | Estructura de carpetas | A. `frontend/` + `backend/` + `lambdas/` + `infra/` · B. Frontend en la raíz | **A** |
| D2 | Arquitectura del backend | A. Monolito modular + Lambda como servicio independiente · B. Microservicios Spring (auth, catálogo, agenda) + gateway | **A** |
| D3 | Herramienta de build | A. Maven · B. Gradle (Kotlin DSL) | **A. Maven** |
| D4 | Almacenamiento del rate limit | A. Memoria (Bucket4j, una instancia) · B. PostgreSQL (Bucket4j JDBC) · C. Redis | **A. Memoria** |

**D2 en detalle (la más importante):**

- **A. Monolito modular + Lambda.** Un solo servicio Spring Boot, dividido en módulos con límites verificados por pruebas
  (por ejemplo con Spring Modulith o ArchUnit). La Lambda de la Fase 6 es un segundo servicio real, desacoplado por SQS.
  - Pros: un contenedor, menos RAM, cabe en la instancia más pequeña de AWS; transacciones simples (la regla de
    "sin doble reserva" vive en una sola base de datos); más rápido de construir y probar.
  - Contras: escala como un solo bloque.
  - Cómo se explica: "empecé con un monolito modular porque el dominio es pequeño; los módulos tienen límites
    verificados y la parte asíncrona ya es un servicio aparte. Si un módulo necesitara escalar solo, se extrae."
- **B. Microservicios Spring.** Tres servicios con su propia base de datos (o esquema) y un gateway.
  - Pros: muestra comunicación entre servicios, descubrimiento y trazabilidad distribuida.
  - Contras: 3–4 contenedores JVM (≈ 300–500 MB de RAM cada uno) no caben en una instancia micro → más costo en AWS;
    la reserva de visitas necesita datos de otro servicio (consistencia eventual); mucho más tiempo en cada fase.

**D3:** Maven es lo más común en ofertas de Java empresarial y su `pom.xml` es fácil de leer. Gradle es más rápido y flexible.

**D4:** Con una sola instancia, la memoria es suficiente y cuesta $0; la limitación (se reinicia con el proceso y no se
comparte entre instancias) queda documentada. PostgreSQL lo hace persistente sin agregar infraestructura. Redis es lo más
común a gran escala, pero agrega un contenedor y, en AWS, ElastiCache tiene costo.

**Ya decidido por el prompt:** Java 25, Spring Boot 4, PostgreSQL, Flyway, springdoc/OpenAPI, JWT, roles ADMIN/USER, BCrypt,
JUnit 5 + Mockito, Testcontainers, GitHub Actions, SQS + Lambda con LocalStack.

## 4. Módulos del backend (D2 = A)

| Módulo | Responsabilidad |
|---|---|
| `shared` | Errores (`ProblemDetail` + `field_errors`), `PageResponse<T>`, configuración de Jackson, reloj inyectable |
| `auth` | Registro, login, refresh con rotación por familias, logout, JWT, CSRF, rate limit y bloqueo progresivo |
| `users` | Usuarios y roles; seed del admin desde variables de entorno (`ADMIN_EMAIL`, `ADMIN_PASSWORD`) |
| `properties` | Catálogo público con filtros, ficha por slug, destacados; CRUD solo para ADMIN |
| `leads` | Recepción de leads con honeypot y rate limit |
| `visits` | Franjas disponibles, agendar, cancelar, reprogramar, estados, bloqueos de agenda del admin |
| `events` | Eventos de uso anónimos (vista de ficha, clic en WhatsApp) |
| `metrics` | Consultas del dashboard (CTEs, window functions, agregaciones) |
| `audit` | Bitácora de auditoría (quién, qué, cuándo) |
| `messaging` | Fase 6: publica "visita agendada" en SQS después de confirmar la transacción |

Regla: un módulo no usa los repositorios de otro; se comunican por servicios públicos o por eventos de dominio.

## 5. Modelo de datos (borrador)

| Tabla | Campos clave | Reglas en la base de datos |
|---|---|---|
| `users` | `id` UUID, `full_name`, `email` (único, minúsculas), `phone`, `password_hash`, `role`, `failed_logins`, `locked_until`, `token_version`, `created_at` | `CHECK (role IN ('ADMIN','USER'))` |
| `refresh_tokens` | `id`, `user_id`, `family_id`, `token_hash` (SHA-256), `expires_at`, `revoked_at`, `replaced_by` | Solo se guarda el hash |
| `properties` | `id`, `slug` (único), `title`, `description`, `operation`, `property_type`, `status`, `price_cop`, `admin_fee_cop`, `area_m2`, `bedrooms`, `bathrooms`, `parking_spots`, `stratum`, `floor`, `year_built`, `neighborhood`, `commune`, `address`, `latitude`, `longitude`, `is_featured`, `published_at` | `CHECK` en enums, estrato 1–6, precios ≥ 0 |
| `property_images` | `property_id`, `position`, `url`, `alt` | — |
| `property_amenities` | `property_id`, `amenity` | PK compuesta |
| `leads` | `id`, `full_name`, `phone`, `email`, `message`, `property_id`, `source`, `consent_accepted`, `created_at`, `first_contact_at` | `consent_accepted = true` |
| `visits` | `id`, `property_id`, `user_id`, `starts_at`, `status`, `note`, `created_at`, `updated_at` | **Índice único parcial** `(property_id, starts_at)` cuando el estado es `pendiente` o `confirmada` → la doble reserva es imposible aunque dos peticiones lleguen a la vez |
| `blocked_slots` | `id`, `starts_at`, `ends_at`, `reason`, `created_by` | — |
| `analytics_events` | `id`, `type`, `property_id`, `commune`, `created_at` | Sin datos personales |
| `audit_log` | `id`, `action`, `actor_id`, `actor_role`, `actor_email`, `detail`, `created_at` | Solo inserción |

## 6. Endpoints

**Ya definidos por el frontend** (se implementan igual):

| Método y ruta | Acceso |
|---|---|
| `GET /properties`, `GET /properties/{id}`, `GET /properties/by-slug/{slug}`, `GET /properties/featured?limit=` | Público |
| `POST /properties`, `PATCH /properties/{id}`, `DELETE /properties/{id}` | ADMIN |
| `POST /leads` | Público (rate limit) |
| `POST /auth/register`, `POST /auth/login` | Público (rate limit) |
| `POST /auth/refresh`, `POST /auth/logout` | Cookie + `X-CSRF-Token` |
| `GET /auth/me` | Autenticado |
| `GET /admin/audit-log?page=&page_size=` | ADMIN |

**Nuevos** (el contrato del frontend se escribe en la fase correspondiente):

| Método y ruta | Acceso | Fase |
|---|---|---|
| `POST /events` | Público (rate limit) | 3a |
| `GET /properties/{id}/available-slots?date=` | Autenticado | 3b |
| `POST /visits`, `GET /visits/mine`, `PATCH /visits/{id}` (cancelar/reprogramar solo las propias) | USER | 3b |
| `GET /admin/visits?from=&to=&property_id=&status=`, `POST /admin/visits`, `PATCH /admin/visits/{id}` | ADMIN | 3c |
| `GET/POST/DELETE /admin/blocked-slots` | ADMIN | 3c |
| `GET /admin/metrics/...` (inventario, embudo, ranking, agenda, precio por m², demanda) | ADMIN | 4 |

Todo endpoint de admin se agrega a `ADMIN_ENDPOINTS` (`roles.test.ts`) y tiene su prueba de 403 en el backend.

## 7. Plan por fase

En cada fase: entregables, pruebas, entrada en `docs/07-bitacora.md` y en `docs/aprendizajes.md`.
"Tú escribes" marca una parte pensada para que la escribas tú y yo la revise.

| Fase | Entregables | Tú escribes |
|---|---|---|
| **1. Backend base** | Proyecto Spring Boot 4 + Java 25; `docker-compose` con PostgreSQL; Flyway (esquema + semilla de los 12 inmuebles); entidades `users`, `properties`, `visits`; API pública de inmuebles y leads; OpenAPI en `/swagger-ui`; manejo global de errores con el contrato de la sección 1 | La migración y la entidad de `visits` |
| **2. Seguridad (OWASP)** | Spring Security, JWT, refresh con rotación por familias, CSRF, BCrypt, roles, CORS con allowlist, rate limit y bloqueo, seed del admin por variables de entorno, auditoría; tabla OWASP Top 10 en `docs/02` | La prueba de que un USER recibe 403 en un endpoint de admin |
| **3a. Conectar el frontend** | `*.http.ts` de auth y auditoría, `httpClient` con `Authorization` y CSRF, `POST /events`, `VITE_API_BASE_URL` al backend, `connect-src` en la CSP | El servicio http de auditoría |
| **3b. Visitas del usuario** | Franjas disponibles, agendar, "Mis visitas", cancelar, reprogramar; pruebas de doble reserva e IDOR | La validación de "sin fechas pasadas" |
| **3c. Agenda del admin** | Calendario día/semana/mes + lista en el celular, estados, bloqueos, filtros (librería: se consulta con opciones) | — |
| **4. Dashboard y SQL** | Consultas con CTEs, window functions y agregaciones; índices; `docs/sql-performance.md` con `EXPLAIN ANALYZE` antes y después; pantalla de KPIs | Una de las consultas con CTE |
| **5. Pruebas y CI/CD** | JUnit 5 + Mockito, Testcontainers con PostgreSQL, Vitest; GitHub Actions con build y pruebas en cada push (filtros por carpeta) | Una prueba con Testcontainers |
| **6. Eventos** | Publicar "visita agendada" en SQS (después del commit de la transacción); Lambda que lo consume; todo en LocalStack; reintentos y cola de mensajes fallidos (DLQ) | El handler de la Lambda |
| **7. AWS** | Guía previa (alerta de presupuesto de 1 USD, usuario IAM, MFA); S3 + CloudFront, contenedor del backend, RDS micro en una zona, API Gateway, SQS + Lambda; script para apagar y borrar todo; `docs/aws-costos.md` | — |
| **8. Kubernetes (opcional)** | Manifiestos del backend y PostgreSQL para kind o minikube | — |

Notas de versiones (se fijan al iniciar la Fase 1, revisando start.spring.io):
- Spring Boot 4 usa Spring Framework 7 y Jackson 3, y sus starters son más pequeños: Flyway, por ejemplo, necesita su propio starter.
- springdoc-openapi y Testcontainers deben usar las versiones compatibles con Spring Boot 4.

## 8. Costos

- **Fases 1–6 y 8: $0.** Todo corre en local con Docker Compose y LocalStack.
- **Fase 7:** el costo se estima en `docs/aws-costos.md` antes de crear cualquier recurso. Hay que verificar qué
  plan gratuito tiene la cuenta de AWS, porque las condiciones para cuentas nuevas cambiaron en 2025 (créditos en vez del
  Free Tier clásico de 12 meses). Todo se borra después de la demo con el script de `infra/aws/`.

## 9. Pasos pendientes

- [x] **Fase 0:** plan aprobado y D1–D4 elegidas (2026-12-08).
- [x] **Entre la Fase 0 y la Fase 1 (pedido del usuario, 2026-12-08):** crear un `CLAUDE.md` nuevo
      (el actual viene del repo original y está desactualizado) y skills propias del proyecto en `.claude/skills/`:
  - `spring-convenciones`: convenciones de código Spring Boot del proyecto.
  - `aws-costos`: revisión de costos antes de crear o cambiar recursos de AWS.
  - `sql-performance`: cómo medir y documentar consultas con `EXPLAIN ANALYZE`.
  - `revisar-antes-de-push`: lista de verificación (secretos, pruebas, build, lint) antes de cada push.
  - `explicar-fase`: actualizar `docs/aprendizajes.md` al cerrar cada fase.
  - Hecho el 2026-12-08. Las skills son locales (en `.gitignore`, no se suben). Falta moverlas de `docs/skills/` a `.claude/skills/` y actualizar el subagente `security-reviewer` (ver `CLAUDE.md`).
- [ ] Mover el frontend a `frontend/` (D1 = A) como primer paso de la Fase 1, antes de crear `backend/`.
- [ ] **Fases 1–8:** según la sección 7, una por una y con aprobación.

## 10. Capacidades técnicas y dónde queda la evidencia

| Capacidad | Evidencia en el repo |
|---|---|
| React + TypeScript | `frontend/` (ya existe) + conexión a la API (Fase 3) |
| Java + Spring Boot, APIs REST | `backend/` + OpenAPI (Fases 1–2) |
| Microservicios / arquitectura orientada a eventos | Módulos con límites verificados + Lambda desacoplada por SQS (Fase 6) |
| PostgreSQL: consultas complejas y optimización | Migraciones Flyway, consultas de métricas, `docs/sql-performance.md` (Fase 4) |
| Seguridad (OWASP) | Spring Security + tabla OWASP Top 10 en `docs/02` (Fase 2) |
| Pruebas automatizadas | JUnit 5, Mockito, Testcontainers, Vitest (Fase 5) |
| Git y CI/CD | Historial por fases + GitHub Actions (Fase 5) |
| Docker / Kubernetes | `Dockerfile`, `docker-compose.yml` (Fase 1), `infra/k8s/` (Fase 8) |
| AWS (S3, Lambda, API Gateway, RDS, SQS) | LocalStack (Fase 6) + `infra/aws/` y `docs/aws-costos.md` (Fase 7) |
