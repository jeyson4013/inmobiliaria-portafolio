# 07 · Bitácora del proyecto

Registro para auditoría: una entrada por fase o hito. Cada entrada incluye fecha, fase, archivos, decisiones (y por qué), pruebas con resultado, pendientes y hash del commit.

---

## 2026-11-09 · Hito 0 · Repositorio, decisión de arquitectura y automatizaciones

### Commit inicial (MVP, fases 1–7)

- Repositorio: `https://github.com/jeyson4013/inmobiliaria-medellin.git` (privado), rama `main`.
- Commit: `6e312f92073503979f389809ccdb7a7a1b97a156` — `feat: MVP frontend inmobiliaria Medellín (fases 1 a 7)`. Contiene 132 archivos.
- Verificación previa al commit:
  - `git check-ignore -v` confirmó que se ignoran `.env`, `.env.local`, `backend/.env` y `node_modules`.
  - Ninguno de ellos aparecía en `git status`.
  - Búsqueda de keys (`AIza…`, `sk-…`, claves privadas) en los archivos a subir: 0 resultados.

### Decisión de arquitectura (tomada por el usuario)

- **Objetivo: opción A**, FastAPI + PostgreSQL.
- **Ahora: opción C**, demo local sobre el mock, con contratos diseñados para A.
- Por qué: el producto aún no está vendido; la prioridad es una demo para mostrar a clientes sin costos de infraestructura.
- Se descartó B (Supabase) por los choques con `docs/02`: sesión en `localStorage`, bcrypt y rate limit no configurable por IP + cuenta.
- Requisitos de la demo:
  - Banner "DEMO" y bloqueo del build de producción con el mock.
  - Credenciales solo de demostración.
  - Datos de ejemplo de 8 semanas.
  - Persistencia en `localStorage` con "Reiniciar demo", como excepción documentada en `docs/02`.

### Automatizaciones de Claude Code (aprobadas por el usuario)

- `.claude/settings.json` + `.claude/hooks/block-env-edits.mjs`: hook PreToolUse que bloquea (código 2) Edit, Write, MultiEdit y NotebookEdit sobre `.env` y `.env.*`, salvo `.env.example`.
  - Pruebas con entradas simuladas:
    - Bloqueados (2): `.env`, `backend/.env`, `.env.local` (también con ruta absoluta de Windows).
    - Permitidos (0): `.env.example`, `backend/.env.example`, `src/App.tsx`.
  - Prueba en vivo: Claude intentó escribir `.env.hooktest` en el scratchpad y el hook lo **bloqueó**.
  - **Ampliado (ajuste 2 de la auditoría):** ahora también bloquea:
    - Read y Grep sobre `.env` y `.env.*`.
    - Cualquier comando Bash o PowerShell que mencione esos archivos.
    - Entradas ilegibles (falla cerrado).
  - Se usa una regex con lookbehind para no bloquear `process.env` ni `import.meta.env`.
  - Prueba ampliada: 15/15 casos OK con un script de prueba fuera del repo. Prueba en vivo: un Read sobre `.env.hooktest` quedó **bloqueado**.
  - Regla: Claude nunca lee `.env.local`.
- `.claude/agents/security-reviewer.md`: subagente de solo lectura. Revisa auth, roles/403, IDOR, CSRF/CORS, datos personales en logs y URLs, secretos y modo demo. Se ejecuta al cerrar cada fase.
- Formato automático, Playwright MCP y context7 quedan para después (decisión del usuario).

### Otros archivos modificados

- `docs/01-contexto-producto.md`: roadmap F8–F11 (modo demo) y decisión de arquitectura.
- `docs/02-reglas-seguridad.md`: excepción de `localStorage` solo para el modo demo.
- `docs/03-arquitectura-frontend.md`: servicios de F8–F11 como mock con contrato FastAPI.
- `CLAUDE.md`: estado actual (arquitectura, repo, hook, subagente, bitácora).
- `.gitattributes` (nuevo): fin de línea LF; corrige los avisos LF→CRLF en Windows.
- `.gitignore`: se agrega `.claude/settings.local.json` (permisos personales).

### Pruebas (línea base antes de F8)

| Comando         | Resultado                             |
| --------------- | ------------------------------------- |
| `npm run build` | OK (`tsc -b` + Vite, built in 1.45 s) |
| `npm run lint`  | OK (oxlint, exit 0)                   |
| `npm audit`     | found 0 vulnerabilities               |
| Tests backend   | N/A (no hay backend todavía)          |

### Pendientes

- Aprobación del plan de la Fase 8 (modo demo).
- Commit de este hito: `docs: decisión de arquitectura, bitácora y automatizaciones` (aprobado por el usuario). El hash se registra en la entrada de la Fase 8.

---

## 2026-11-09 · Fase 8 · Autenticación y roles (modo demo)

### Commits

- Hito previo: `f3db57a` — `docs: decisión de arquitectura, bitácora y automatizaciones` (subido a `origin/main`).
- Cierre de esta fase: `feat(fase-8): autenticación y roles en modo demo`. Es el commit que contiene esta entrada; su hash se registra en la entrada de la Fase 9 (`git log --oneline`).

### Plan aprobado y ajustes de la auditoría (todos implementados)

1. **Redirección abierta:** `getSafeRedirect` acepta solo rutas internas. Probado con 21 casos unitarios y 2 de interfaz, incluido `?volver=https://evil.com` → `/mi-cuenta`.
2. **Hook ampliado:** bloquea Read y Grep sobre los archivos de entorno con secretos y los comandos Bash/PowerShell que los mencionen. Probado con 15/15 casos y en vivo (registrado en el hito anterior).
3. **PBKDF2-SHA256:** 600.000 iteraciones, salt aleatorio de 16 bytes por usuario y rechazo de hashes debilitados (tests).
4. **Bitácora:** registra `auth.login_failed` y `auth.locked`, además de `auth.login`, `auth.logout` y `demo.reset`.
5. **noindex:** en `/ingresar`, `/registro`, `/mi-cuenta`, `/admin/*` y el 403. Verificado en el navegador en 6 anchos y en un test.

Decisiones del usuario:

- Vitest + Testing Library + jsdom.
- `demo1234` solo para las cuentas sembradas.
- `build` falla con el mock; `build:demo` está permitido.
- Usuario de demo: `usuario@demo.co`.

### Archivos

- **Nuevos:**
  - Tipos y config: `src/types/auth.ts`, `src/config/demo.ts`.
  - Servicios de auth: `src/services/auth/` (`auth.service`, `auth.mock`, `auth.schema`, `auth.dto`, `auth.mapper`, `passwordPolicy`, `tokenStore`).
  - Servicios de admin: `src/services/admin/` (`auditLog.service`, `auditLog.mock`).
  - Servicios de demo: `src/services/demo/` (`mockBackend`, `demoDb`, `demoStorage`, `loginThrottle`, `passwordHash`, `demo.service`, `demo.mock`).
  - Interfaz de auth: `src/features/auth/` (`AuthProvider`, `authContext`, `authMessages`, `accountLinks`, `useAuthRedirect` y los componentes `RequireAuth`, `ForbiddenMessage`, `LoginForm`, `RegisterForm`, `PasswordRequirements`, `DemoAccounts`, `UserMenu`, `MobileAccountLinks`, `AuthPageLayout`).
  - Otros componentes: `src/features/admin/components/AuditLogList.tsx`, `src/features/demo/DemoBanner.tsx`, `src/components/ui/PasswordField.tsx`.
  - Páginas: `src/pages/LoginPage.tsx`, `RegisterPage.tsx`, `AccountPage.tsx` y `src/pages/admin/` (`AdminLayout`, `AdminHomePage`, `AuditLogPage`).
  - Utilidades: `src/utils/safeRedirect.ts`, `src/utils/privacy.ts`.
  - Pruebas: `src/test/setup.ts`, `src/test/demoServices.ts` y 7 archivos `*.test.ts(x)`.
- **Modificados:**
  - `src/App.tsx` (`AuthProvider`) y `src/app/router.tsx` (rutas y guards).
  - `src/components/layout/Header.tsx` (banner DEMO y cuenta).
  - `src/config/env.ts` (`USE_MOCK` literal) y `src/services/index.ts` (servicios de auth, bitácora y demo; stub 501 sin mock).
  - `src/services/http/apiError.ts` y `httpClient.ts` (`CONFLICT`/409) y `src/services/mockUtils.ts` (sin latencia ni errores en modo `test`).
  - `vite.config.ts` (bloqueo del build, `noindex` en la demo, Vitest) y `package.json` (scripts `build:demo`, `test`, `test:watch`; devDependencies).
  - `docs/01` (F8 marcada), `docs/02`, `docs/03`, `docs/04`, `docs/05` y `CLAUDE.md`.
- **Dependencias nuevas (solo desarrollo; las instaló Claude con aprobación del usuario):** `vitest@5.1.0`, `@testing-library/react@16.3.3`, `@testing-library/user-event@14.6.8`, `@testing-library/jest-dom@7.0.1`, `@testing-library/dom@10.4.2` y `jsdom@31.0.0`. En otra máquina hay que ejecutar `npm install`.

### Decisiones y por qué

- **"Servidor" simulado (`MockBackend`) con la misma semántica que FastAPI:**
  - 401 sin token, 403 por rol validado en el servicio, refresh con rotación y detección de reutilización.
  - Por qué: las pantallas se conectarán al backend sin cambios y las pruebas de 403 ya existen.
- **`mutateDemoDb` síncrono, con el trabajo asíncrono antes:**
  - El hash y los tokens se calculan antes; leer, modificar y guardar ocurre sin `await` en medio.
  - Por qué: así no se pisan cambios entre operaciones concurrentes.
- **El rate limit usa el correo escrito (exista o no):**
  - Por qué: la respuesta es idéntica y no revela qué cuentas hay.
  - Se agregó un límite de 20/min por IP contra el _password spraying_.
- **Correos enmascarados en la bitácora para no-admins:**
  - Por qué: minimización de datos (Ley 1581). El personal (admin) queda identificado con su correo completo.
- **Un solo refresh a la vez en `AuthProvider`:**
  - Por qué: con StrictMode, el doble montaje dispararía dos refresh, y el segundo parecería un robo y cerraría la sesión.
- **Eliminación del código de demo en producción:**
  - Hallazgo propio durante la fase: con `env.useMock` (leído a través de un objeto) el bundle de producción **incluía credenciales y el mock**.
  - Corrección: `USE_MOCK` y literales `import.meta.env.VITE_USE_MOCK` en `Header`, `LoginPage` y `RegisterPage`.
  - Resultado: 0 restos de la demo (verificado con grep, ver pruebas).
- **Header en 1024–1279 px:** el menú de cuenta muestra solo el ícono; antes, "Todos los inmuebles" se partía en dos líneas (lo detectó la captura en 1024 px).
- **Contraste AA:** se quitó `opacity-80` de las tarjetas "próximamente" del panel admin (lo detectó axe).
- **`auth.http.ts` no se escribió:** se hará con el backend real, para no dejar código sin probar.

### Revisión de seguridad (subagente security-reviewer)

- **Cómo se ejecutó:** el tipo `security-reviewer` aún no estaba registrado en la sesión (Claude Code carga los agentes al iniciar). Se ejecutó con un agente general que siguió `.claude/agents/security-reviewer.md` en modo de solo lectura.
- **Veredicto: APTO.** 0 hallazgos críticos, altos o medios; 5 bajos y 6 informativos.
- **Corregidos en esta fase:**
  - **B2:** los refresh revocados se borraban a las 24 h y se perdía la detección de robo. Ahora se conservan hasta su vencimiento (test agregado).
  - **B3:** el registro calculaba PBKDF2 antes del rate limit. Ahora el límite y el duplicado se comprueban antes y el duplicado se vuelve a comprobar tras el hash (test del 6.º registro agregado).
  - **B5:** aviso "usa datos ficticios" en `/registro`, solo en la demo y eliminado del bundle de producción.
  - **I5:** el hash de relleno se precalcula en `ready()`.
- **Llevados al contrato del backend** (encabezado de `auth.dto.ts`):
  - **B1:** periodo de gracia del refresh para varias pestañas.
  - **B2:** familias de tokens.
  - **I1:** test de CSRF.
  - **I2:** `token_version`/`jti` para los JWT.
  - **I3:** alerta por bloqueo del admin.
  - **I6:** `X-Robots-Tag` y `connect-src`.
- **I4 (aceptado):** el 409 del registro permite saber qué correos existen, mitigado con el límite de 5/h y un mensaje suavizado. Se elimina del todo con verificación por correo en el backend.
- **Pendiente de decisión del usuario (cambia la configuración de Claude Code; no se aplicó a pedido de un subagente):**
  - **B4:** el hook no revisa el parámetro `glob` de Grep ni comodines de shell como `.e?v`.
  - **Nota de proceso:** el hook bloquea `git check-ignore -v` sobre esos archivos, que el propio revisor pide ejecutar.
- **Tests agregados tras la revisión:**
  - Login con campo extra → VALIDATION.
  - Bloqueo del admin con correo completo y de una cuenta inexistente enmascarado con rol null.
  - Reinicio de la demo sin sesión.
  - Reutilización de un refresh rotado hace más de 24 h.
  - 6.º registro → 429.
  - `?volver=` con tabulación y rutas codificadas.

### Pruebas (resultado final, sobre el código del commit)

| Comando / verificación                                                                 | Resultado                                                                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test` (Vitest)                                                                    | **7 archivos, 66/66 pruebas OK** (servicios de auth, roles 403/401, throttle, demoDb/PBKDF2, safeRedirect, guards, flujo de login)                                                                                                                                    |
| `npm run build`                                                                        | **Falla a propósito** (exit 1): "[seguridad] Build de producción bloqueado: VITE_USE_MOCK no es "false""                                                                                                                                                              |
| `npm run build:demo`                                                                   | OK; `index.js` 369,70 kB (gzip 114,00 kB); `index.html` con `noindex, nofollow`                                                                                                                                                                                       |
| `VITE_USE_MOCK=false vite build` (carpeta temporal)                                    | OK; `index.js` 351,78 kB (gzip 108,90 kB). Restos de la demo: credenciales 0, `inmo-demo` 0, `localStorage` 0, banner 0, aviso 0                                                                                                                                      |
| `npm run lint` (oxlint)                                                                | OK, exit 0                                                                                                                                                                                                                                                            |
| `npx prettier --check`                                                                 | OK                                                                                                                                                                                                                                                                    |
| `npm audit`                                                                            | found 0 vulnerabilities                                                                                                                                                                                                                                               |
| Navegador real (Chrome headless + axe-core 4.14, `vite preview` con CSP de producción) | **42 revisiones** (7 vistas × 320/375/768/1024/1280/1920 px): sin scroll horizontal, sin texto cortado ni header partido, **0 violaciones axe WCAG 2.1 AA**, 0 CSP, 0 errores JS, noindex OK, el user en `/admin` no ve nada de admin, la sesión persiste al recargar |
| Tests backend                                                                          | N/A (no hay backend todavía)                                                                                                                                                                                                                                          |

Nota: el bundle principal de la demo creció unos 28 kB (≈ 8 kB gzip) respecto a F7 por `AuthProvider`, los esquemas y la lista de contraseñas. En producción crece unos 10 kB (≈ 3 kB gzip).

### Pendientes

- **Decisión del usuario:** endurecer el hook (B4) y permitir `git check-ignore` (nota de proceso).
- **Observación previa a esta fase (F7):** en el footer, a 1024 px, el correo `contacto@inmobiliariamedellin.co` se parte en la última letra. Es cosmético y no se tocó.
- **Fase 9 (agendamiento):** requiere aprobación. Toda acción de admin nueva debe sumarse a `ADMIN_ENDPOINTS` y a `AUDIT_ACTIONS`.
- **Herramienta de QA:** el script de navegador vive fuera del repo (scratchpad). Si se quiere repetible, Playwright quedó pendiente como decisión del usuario.

---

## 2026-12-08 · Fase previa · Repo nuevo, revisión de secretos y marca

- **Repo nuevo:** `https://github.com/jeyson4013/inmobiliaria-portafolio.git`, rama `main`. Se clonó desde `inmobiliaria-medellin` (último commit `98f71ef`) y se cambió `origin` al repo nuevo. El repo original no se tocó.
- **Backend objetivo:** Java 25 + Spring Boot 4 + PostgreSQL, en lugar de FastAPI.
- **Revisión de secretos (historial completo, 3 commits):** 0 llaves de Google Maps, AWS, GitHub, llaves privadas o JWT. Nunca se versionó un `.env`. Solo hay credenciales de demo y de pruebas (públicas por diseño). `.gitignore` ya cubre `.env`, `.env.*` y `*.local`; `.env.example` ya existía sin valores reales.
- **Marca:** "Guayacán Inmobiliaria", con correo `contacto@example.com`, en `src/config/site.ts`, `index.html`, `README.md` y `public/og-image.png` (regenerada a 1200×630 con las fuentes y colores del proyecto).
- **Referencias actualizadas:** `package.json` / `package-lock.json` (`inmobiliaria-portafolio`), `CLAUDE.md`, `docs/01` y `.env.example`.
- **Docs nuevos:** `docs/plan-backend.md` (borrador; se completa en la Fase 0).
- **Pendiente (pedido del usuario):** entre la Fase 0 y la Fase 1, crear un `CLAUDE.md` nuevo y las skills de `.claude/skills/` (ver `docs/plan-backend.md`).
- **Notas:** el correo personal del autor aparece en los commits; el usuario decide si usa el correo `noreply` de GitHub para los commits nuevos. Para el mapa, crear una llave de Google Maps propia de este repo, restringida por dominio.
- Commit: `20e08c7` — `chore: repo nuevo, revisión de secretos y documentación del backend` (primer push a `inmobiliaria-portafolio`, 2026-12-08).

---

## 2026-12-08 · Fase 0 · Diagnóstico y plan del backend

- **Archivos:** `docs/plan-backend.md` (plan completo), `docs/01-contexto-producto.md` (roadmap del backend). Sin código.
- **Diagnóstico:** el frontend ya define el contrato de la API (`property.dto.ts`, `auth.dto.ts`, `lead.http.ts`, `httpClient.ts`). El backend debe cumplirlo: `snake_case`, `/api/v1`, paginación `{items,total,page,page_size}`, 422 con `field_errors`, 429 con `Retry-After`, refresh en cookie `HttpOnly` con rotación y CSRF.
- **Hallazgos:** la Fase 3 se divide en 3a/3b/3c porque las pantallas de visitas y agenda no existen; hace falta `POST /events` para las métricas; la cookie `SameSite=Strict` obliga a servir sitio y API con el mismo dominio en AWS (Fase 7); la doble reserva se garantiza con un índice único parcial.
- **Decisiones del usuario (todas las recomendadas):** D1 carpetas `frontend/` + `backend/` + `lambdas/` + `infra/`; D2 monolito modular + Lambda desacoplada por SQS; D3 Maven; D4 rate limit en memoria (Bucket4j, una instancia; limitación documentada).
- **Decidido por el prompt:** BCrypt (en lugar de Argon2 de `docs/02`; se actualiza en la Fase 2).
- **Pruebas:** no aplica (fase sin código).
- Commit: `16dded1` — `docs: diagnóstico y plan del backend (fase 0)`.

---

## 2026-12-08 · Entre Fase 0 y Fase 1 · CLAUDE.md nuevo y skills del proyecto

- **`CLAUDE.md` reescrito:** orden de lectura (prompt, plan, bitácora), reglas de trabajo, seguridad, comandos de frontend y backend, pasos de cierre de fase y estado actual. Quita las referencias a FastAPI y a las fases F9–F11.
- **Decisiones del usuario:**
  - Claude hace los commits (y el push si hay credenciales).
  - Preguntar solo lo necesario: decisiones grandes de arquitectura o diseño y acciones irreversibles.
- **Skills** (`spring-convenciones`, `sql-performance`, `aws-costos`, `revisar-antes-de-push`, `explicar-fase`) e índice `docs/skills.md`.
  - **Decisión del usuario:** son herramientas de trabajo locales y **no se versionan** (`.gitignore`: `.claude/skills/`, `docs/skills/`, `docs/skills.md`).
- **Limitación:** la sesión remota no puede escribir en `.claude/` (carpeta protegida). Las skills quedan en `docs/skills/`.
  - Pendiente: moverlas a `.claude/skills/` (sin commit).
  - Pendiente: actualizar `.claude/agents/security-reviewer.md` (aún menciona FastAPI, Argon2, Pydantic y pytest).
- **Verificación:** solo documentación; se revisó el diff en busca de secretos (0) y que las rutas citadas existan.
- Commit: `45bfd02` — `docs: CLAUDE.md nuevo para el backend Spring Boot`.

---

## 2026-12-08 · Limpieza del historial (notas de trabajo fuera del repo)

- **Decisión del usuario:** las notas de trabajo personales no se publican.
- **Cambio:** se eliminaron dos archivos de notas de todo el historial con `git filter-branch --index-filter` (commits desde `98f71ef` en adelante). Quedan solo en la copia local y en `.gitignore`.
- **Hashes nuevos:** `83f4b83` → `20e08c7`, `a688a5e` → `16dded1`, `9bc8320` → `45bfd02`. Esta bitácora ya usa los nuevos.
- **Publicación:** requiere `git push --force-with-lease` (lo ejecuta el usuario; el entorno de Claude no puede hacer push).
- Se quitó del plan la columna de tareas para el usuario (se conserva en las notas locales).

---

## 2026-12-08 · Fase 1 (en curso) · Backend base

### Paso 1: frontend a `frontend/` (en `main`)

- `git mv` de todo el frontend (se conserva el historial). Ajustes: `.vscode/settings.json` (`typescript.tsdk`), `README.md`, `CLAUDE.md`.
- Verificación desde `frontend/`: 66 pruebas OK, lint 0 avisos, `build:demo` OK, `build` falla con el mock (esperado), `npm audit` 0.
- Commit: `876189c`.

### Paso 2: backend base (rama `fase-1-backend`)

- **Stack:** Spring Boot 4.2.0, Java 25, Maven, PostgreSQL 17, Flyway, springdoc-openapi 3.2.0, Testcontainers.
- **Estructura:** monolito modular `co.inmobiliaria.{shared, properties, leads, users}`, cada módulo con `api`, `application`, `domain`, `infrastructure`. `leads` consulta inmuebles por `PropertyQueryService`, sin usar el repositorio ni la entidad de otro módulo.
- **Base de datos:**
  - `V1__esquema_inicial.sql`: `users`, `properties`, `property_images`, `property_amenities`, `leads`, con `CHECK`, `UNIQUE` y `FK`. Sin índices de rendimiento (se agregan midiendo en la Fase 4).
  - `db/seed/R__inmuebles_ejemplo.sql`: los 12 inmuebles del mock, generados desde `frontend/src/mocks/data/properties.ts`. Solo en los perfiles `dev` y `test`.
- **API (contrato del frontend):**
  - `GET /api/v1/properties` (filtros, orden con allowlist, paginación 1–50), `/{id}`, `/by-slug/{slug}`, `/featured` y `POST /api/v1/leads` (honeypot, celular normalizado, inmueble existente).
  - JSON en `snake_case` y campos desconocidos rechazados.
  - Errores RFC 9457: 422 con `field_errors`, 404 y 409.
  - Búsqueda sin tildes con `unaccent`.
- **Infraestructura:** `backend/Dockerfile` (dos etapas, usuario sin privilegios, healthcheck), `infra/docker-compose.yml` (PostgreSQL + backend, puertos solo en `127.0.0.1`), `.env.example` sin valores.
- **Pruebas escritas:** 3 unitarias (`PhoneNormalizer`, `toSnakeCase`, normalización y escape de LIKE) y 2 de integración con Testcontainers (`PropertyApiIT`: 8 casos; `LeadApiIT`: 5 casos).
- **Verificado en el entorno de Claude:**
  - El esquema y la semilla se ejecutaron en PostgreSQL 17 real (PGlite + `unaccent`): carga idempotente, búsqueda sin tildes y 6 restricciones rechazando datos inválidos.
  - Los valores esperados de las pruebas se calcularon contra esa base de datos.
  - Sintaxis de los 46 archivos Java OK con `javac`.
- **Verificado en la máquina del usuario (2026-12-08):**
  - `docker compose up --build`: compila, Flyway aplica `V1` y la semilla, Hibernate valida el esquema, arranca en ~7 s, health `UP`.
  - 15 llamadas reales a la API (catálogo, filtros, orden, búsqueda sin tildes, paginación, 422/404, leads, OpenAPI): todas con el resultado esperado.
  - `mvn verify` en Docker (JDK 25 + Testcontainers): **21 pruebas unitarias y 13 de integración en verde, BUILD SUCCESS**, sin advertencias del compilador (2 min 40 s).
- **Parte del usuario:** `V2__visitas.sql` + entidad `Visit` (guía local en `docs/notas/`).
- Commit: ver `git log` de la rama `fase-1-backend`.

