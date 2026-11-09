# Prompt para Claude Code (VS Code) · Fase 8 en adelante

> Copia todo lo que está debajo de la línea y pégalo en el chat de Claude Code en VS Code.

---

Actúa como Senior Full-Stack Architect, Product Manager y experto en ciberseguridad (React, TypeScript, Tailwind, Python/FastAPI).

## 0. Antes de escribir una sola línea

1. Lee `CLAUDE.md` y TODOS los archivos de `docs/` en orden (01 a 06). Son la memoria y la trazabilidad del proyecto: contexto de negocio, reglas de seguridad, arquitectura, sistema de diseño, checklist de despliegue y este plan.
2. Respeta las reglas de trabajo de `CLAUDE.md`:
   - Fases estrictas: no escribir código de la siguiente fase sin mi aprobación explícita.
   - Consultarme con opciones antes de decisiones importantes.
   - Todo responsive (320–1920 px).
   - Responder en español.
   - Cerrar cada respuesta con "Resumen de lo implementado" y "Siguientes pasos".
3. Usa los plugins y skills instalados cuando aporten valor:
   - `claude-code-setup` (claude-automation-recommender): al inicio, para recomendar hooks y automatizaciones del nuevo backend. No apliques nada sin mi aprobación.
   - `task-observer` (`/learn`, `/preferences`): cuando te corrija o fije una preferencia, guárdala en `CLAUDE.md`.
   - Skills de diseño frontend, si están disponibles, para las pantallas nuevas (respetando `docs/04-sistema-diseno.md`).
4. Trazabilidad para auditoría: otra sesión de Claude va a AUDITAR tu trabajo. Al cerrar cada fase:
   - Actualiza `docs/` (roadmap en 01, reglas nuevas en 02, arquitectura en 03, componentes en 04).
   - Agrega una entrada a `docs/07-bitacora.md` (créalo) con: fecha, fase, archivos creados o modificados, decisiones tomadas y por qué, pruebas ejecutadas y su resultado, y pendientes.
   - Ejecuta `npm run build`, `npm run lint` y `npm audit`, y los tests del backend; pega el resultado en la bitácora.

## 1. Contexto clave (ya decidido en fases 1–7)

- El frontend MVP está completo: catálogo, ficha con Google Maps, leads, SEO, accesibilidad y CSP.
- Toda la app consume la Capa de Servicios (`src/services`, interfaces + mock/http). Ningún componente llama a la API directamente.
- `docs/02-reglas-seguridad.md` ya define el backend: FastAPI, rate limiting con slowapi + Redis, Pydantic estricto, SQLAlchemy parametrizado, JWT de acceso de 15 min en memoria, refresh token en cookie HttpOnly + Secure + SameSite=Strict con rotación, Argon2 y CSRF.

## 2. ⚠️ Primera tarea: DECISIÓN DE ARQUITECTURA (consúltame, no la tomes tú)

Lo que pido requiere seguridad REAL. Un login y unos roles hechos solo en el frontend se pueden saltar desde el navegador, y cualquier contraseña en variables `VITE_` queda pública. Preséntame estas opciones con pros, contras y costos, y espera mi elección:

- **A. Backend propio en Python (FastAPI) + PostgreSQL** (SQLite en desarrollo). Encaja con el plan original y `docs/02`. Propón la estructura de carpetas (ej. `/backend` junto al frontend actual) y cómo correr ambos en local.
- **B. Backend como servicio (ej. Supabase)**: auth y base de datos gestionadas, con Row Level Security para separar roles. Más rápido, pero con dependencia externa.
- **C. Solo maqueta en frontend (mock)**: sirve únicamente para ver las pantallas. NO es segura y NO se puede publicar. Si la elijo, márcala claramente como demo.

## 3. Requerimientos (implementar por fases tras mi elección)

### Fase 8 · Autenticación y roles

- Roles: `admin` y `user`. El rol se valida SIEMPRE en el servidor. Los guards de rutas del frontend son solo UX.
- Un `user` no puede acceder a NADA de admin: ni rutas, ni endpoints, ni datos. Prueba explícitamente que un user con token válido recibe 403 en cada endpoint de admin (tests automáticos).
- Registro de usuario:
  - Campos: nombre, correo, celular colombiano (reutiliza la validación de `lead.schema.ts`) y contraseña.
  - Checkbox obligatorio de autorización de datos (Ley 1581, enlace a `/politica-de-datos`).
  - Política de contraseña: mínimo 10 caracteres y verificación de contraseñas comunes.
- Login:
  - Rate limit de 5 intentos por minuto (por IP + cuenta) y bloqueo progresivo.
  - Mensajes genéricos: no revelar si el correo existe.
  - Cerrar sesión e invalidar el refresh token.
- Cuenta admin inicial: créala con un script de seed que lea `ADMIN_EMAIL` y `ADMIN_PASSWORD` desde `backend/.env`. NUNCA las escribas en el código, en `VITE_*` ni en los docs. `backend/.env` va en `.gitignore`, y crea `backend/.env.example` sin valores. Yo pondré las credenciales.
- No se puede crear un admin desde el registro público.
- Bitácora de auditoría de acciones del admin (quién, qué, cuándo).

### Fase 9 · Agendamiento de visitas (user)

- Solo usuarios registrados agendan. Desde la ficha del inmueble: "Agendar visita", elegir fecha y franja horaria disponible, y agregar una nota opcional.
- Reglas de negocio:
  - Horario lunes a sábado, 8:00–18:00 (ver `src/config/site.ts`).
  - Franjas de 1 hora y sin fechas pasadas.
  - Sin doble reserva de la misma franja e inmueble.
  - No se agendan inmuebles vendidos o arrendados.
  - Máximo de visitas pendientes por usuario (propón un número).
- Panel "Mis visitas" del user: ver, cancelar y reprogramar SOLO sus visitas. Prueba que un user no puede ver ni editar visitas de otro (IDOR).
- Estados de la visita: pendiente → confirmada → realizada / cancelada / no asistió.
- Al agendar, mostrar la confirmación y la opción de escribir por WhatsApp (ya existe `buildPropertyMessage`).

### Fase 10 · Agenda del administrador

- Calendario con vistas de día, semana y mes, más una vista de lista en el celular. Debe ser 100 % responsive.
- Cada visita muestra: inmueble, cliente (nombre, celular y correo con enlace a WhatsApp/llamar), franja, estado y nota.
- El admin puede crear, editar, mover, confirmar, cancelar y marcar realizada o no asistió. También puede bloquear franjas (festivos o días sin agenda).
- Filtros por inmueble, estado y rango de fechas.
- Si propones una librería de calendario, dame opciones (peso, licencia, accesibilidad) antes de instalarla.

### Fase 11 · Dashboard del administrador (solo admin)

- Registrar eventos para medir: vista de ficha, clic en WhatsApp, lead enviado y visita agendada.
  - Agregados y anónimos, sin datos personales.
  - Si requiere aviso de cookies o analítica, consúltame.
- KPIs con filtro de periodo (hoy, 7 días, mes actual, comparación con el mes anterior):
  - Inventario: total de inmuebles por estado y por operación (venta/arriendo), y por comuna.
  - Más vistos: ranking de vistas por inmueble y su tendencia.
  - Días en el mercado: los que llevan más tiempo publicados sin venderse ni arrendarse, con una alerta para más de 60 días.
  - Inmuebles con muchas vistas y pocos leads (posible problema de precio o fotos).
  - Inmuebles sin visitas agendadas en los últimos 30 días.
  - Embudo de conversión: vistas → leads (formulario + WhatsApp) → visitas agendadas → visitas realizadas → cierres.
  - Leads por origen (formulario de ficha, contacto, WhatsApp) y por comuna.
  - Agenda: visitas de hoy y de la semana, tasa de cancelación y tasa de no asistencia.
  - Tiempo de respuesta a leads (desde el lead hasta el primer contacto o la confirmación).
  - Precio promedio por m² por comuna y operación.
  - Demanda: comunas y rangos de presupuesto más filtrados en el catálogo.
- Diseño: tarjetas de KPI y gráficas legibles, accesibles y responsive, con los colores de `docs/04`. Que cada indicador responda una pregunta del día a día ("¿qué atiendo hoy?") o del mes ("¿qué inmueble debo revisar de precio?").

## 4. Calidad obligatoria en cada fase

- TypeScript estricto, sin `any`; Pydantic estricto en el backend; endpoints documentados (OpenAPI).
- Tests:
  - Backend con pytest: auth, roles (403), IDOR, rate limit, doble reserva y validaciones.
  - Frontend: flujos críticos.
- Seguridad:
  - Actualizar `security-headers.ts` (`connect-src` del API).
  - CORS con lista explícita y CSRF en endpoints con cookie.
  - Ningún dato personal en URLs ni en logs.
- Accesibilidad AA y responsive verificados en 320, 375, 768, 1024, 1280 y 1920 px.
- Al agregar dependencias, avísame que debo ejecutar `npm install` o `pip install`.

Empieza por el punto 0 y el punto 2. No escribas código hasta que yo elija la arquitectura.
