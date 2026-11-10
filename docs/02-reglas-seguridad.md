# 02 · Reglas de Seguridad

## Principios
- El frontend **nunca** es frontera de seguridad: toda validación se repite en el backend.
- Mínimo privilegio, defensa en profundidad, fallar de forma segura.
- Cero secretos en el frontend: variables `VITE_*` son públicas por definición.

## Frontend (aplica desde ya)
- Prohibido `dangerouslySetInnerHTML`; si fuera inevitable → sanitizar con DOMPurify.
- Validar formularios con `zod` (UX + primera barrera), longitudes máximas en todo input.
- Enlaces externos: `rel="noopener noreferrer"`.
- No guardar tokens ni datos personales en `localStorage`/`sessionStorage`.
  - **EXCEPCIÓN solo para el modo demo** (`VITE_USE_MOCK=true`, F8–F11): el estado de la demo se guarda en `localStorage`.
    Incluye usuarios y sesión de demo, visitas y eventos, todos con datos ficticios.
    Hay un botón "Reiniciar demo" que lo borra y recarga los datos de ejemplo.
    En producción (`VITE_USE_MOCK=false`) sigue **prohibido**: el código de persistencia vive solo en la implementación mock y nunca en `*.http.ts`.
  - Credenciales de demo (`admin@demo.co` y un usuario de demo): solo de demostración, públicas por diseño, nunca reales.
  - La demo no es frontera de seguridad: se marca con un banner "DEMO" visible y no se publica.
- No loguear datos personales (PII) en consola.
- `npm audit` antes de cada despliegue; dependencias mínimas y mantenidas.
- Despliegue con cabeceras: CSP, HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `frame-ancestors 'none'`.

## Google Maps API key
- La key es pública en el navegador: SIEMPRE restringirla en Google Cloud Console.
  - Restricción de aplicación: referentes HTTP (`localhost:5173/*` en dev, dominio real en prod).
  - Restricción de API: solo "Maps JavaScript API" (y las que se usen, ej. Geocoding).
- Configurar presupuesto y alertas de facturación en Google Cloud para evitar cobros sorpresa.
- PENDIENTE al pasar a cuenta completa (antes de producción): fijar cuota "Map loads per day" = 300 (en prueba gratuita no es editable) y agregar el dominio real a la key.
- Estado actual: proyecto "My First Project", prueba gratuita activa, key restringida (localhost:5173, solo Maps JavaScript API), presupuesto "alerta-google-maps" 4.000 COP/mes (alertas 50/90/100 % reales, sin créditos). Corte manual: inhabilitar Maps JavaScript API.
- Variable: `VITE_GOOGLE_MAPS_API_KEY` en `.env.local` (nunca en el repositorio).
- Agregar `maps.googleapis.com` / `maps.gstatic.com` a la CSP al desplegar.

## Cabeceras de seguridad (implementado en F7)
- Fuente única: `security-headers.ts` (CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy).
- CSP sin `'unsafe-inline'` en scripts. `'unsafe-eval'` + `blob:` y los dominios de Google se permiten solo porque Google Maps los exige.
- `npm run preview` aplica las cabeceras; `npm run build` genera `dist/_headers` y `dist/_redirects`.
- Verificado: 0 violaciones CSP en todas las páginas (también con Maps) y bloqueo real de scripts inyectados.
- Datos estructurados (JSON-LD) sin `dangerouslySetInnerHTML` y escapando `<`.
- `npm audit`: 0 vulnerabilidades (revisar antes de cada despliegue).

## Backend Python (futuro) · Rate Limiting
- Middleware de rate limiting (ej. `slowapi`) con almacenamiento compartido en **Redis**.
- Límites por IP + identificador de cuenta:
  - Login: 5 intentos / min; bloqueo temporal progresivo tras 10 fallos.
  - Búsquedas/listados: ~60 req / min por IP.
  - Envío de leads: ~5 / hora por IP + honeypot/captcha invisible anti-spam.
- Respuesta `429 Too Many Requests` con cabecera `Retry-After`.
- Capa externa anti-DDoS (CDN/WAF, ej. Cloudflare) delante de la API.
- Paginación obligatoria y tope máximo de `page_size` en listados.

## Backend Python · Validación de inputs (XSS / SQLi)
- Esquemas **Pydantic** estrictos: tipos, rangos, longitudes, enums; rechazar campos extra.
- Acceso a datos solo vía ORM / consultas parametrizadas (SQLAlchemy). Prohibido concatenar SQL.
- Allowlist para filtros y ordenamiento (nunca pasar nombres de columna crudos).
- Escapar/sanitizar texto libre en salida (ej. `bleach`); React escapa por defecto en render.
- Validar archivos subidos (tipo MIME real, tamaño, renombrado, almacenamiento fuera del webroot).

## Backend Python · Manejo de tokens
- **Access token** JWT de vida corta (≈15 min), guardado solo en memoria en el frontend.
- **Refresh token** en cookie `HttpOnly; Secure; SameSite=Strict`, con rotación en cada uso y revocación en servidor.
- Firma con algoritmo fijo (no aceptar `alg: none`), validar `exp`, `iss`, `aud`.
- Protección CSRF para endpoints que usan cookies.
- Contraseñas con **Argon2** (o bcrypt); nunca en texto plano ni en logs.
- CORS con allowlist explícita de orígenes; HTTPS obligatorio.

## Formulario de leads (implementado en F6)
- Validación con zod en el navegador (`leadFormSchema`) y de nuevo en el servicio (`leadInputSchema`), como hará el backend.
- Honeypot `website`: si llega lleno, se muestra éxito pero no se envía nada (el bot no se entera).
- Rate limit simulado: 5 leads por hora; el 6.º muestra un mensaje con el tiempo de espera y la alternativa de WhatsApp.
- Datos personales solo en el BODY (POST /leads); nunca en la URL ni en la consola.
- Backend futuro: repetir honeypot + rate limit por IP + captcha invisible si aparece spam.
- Herramientas de desarrollo: NO usar proxies/routers de modelos de terceros (ej. OmniRoute) que puedan exponer código o `.env.local`.

## Datos personales (Colombia)
- Cumplir Ley 1581 de 2012: checkbox de autorización de tratamiento de datos en todo formulario de lead.
- Enlace visible a la política de privacidad.
- Minimizar datos: pedir solo lo necesario para contactar (nombre, teléfono, email, mensaje).

## Autenticación y roles · Fase 8 (modo demo, contrato para FastAPI)
- **Rol validado en el "servidor":** `MockBackend.authorize()` equivale a `Depends(require_role("admin"))`.
  - Un `user` con token válido recibe **403** y sin sesión se recibe **401**.
  - Guards de rutas (`RequireAuth`) = solo UX.
  - Todo endpoint de admin nuevo DEBE sumarse a `ADMIN_ENDPOINTS` en `src/services/admin/roles.test.ts`.
- **Registro público:**
  - El esquema es `.strict()`: enviar `role` falla con 422. Pydantic usará `extra="forbid"`.
  - Siempre crea `role: 'user'`.
  - Límite de 5 registros por hora por cliente.
  - Si el correo ya existe responde 409 con un mensaje no categórico. Para evitar del todo la enumeración hará falta verificar el correo en el backend.
- **Política de contraseña** (`passwordPolicy.ts`):
  - Entre 10 y 128 caracteres.
  - Se rechazan unas 120 contraseñas comunes (español e inglés) y las de un solo carácter repetido.
  - No puede contener el nombre ni la parte local del correo.
  - El backend usará una lista ampliada.
- **Login:**
  - Mensaje genérico "Correo o contraseña incorrectos" (401), exista o no el correo.
  - Si el correo no existe se verifica contra un hash de relleno, para igualar el tiempo de respuesta.
  - Rate limit de 5 intentos por minuto por IP + cuenta y de 20 por minuto por IP (frena el *password spraying*).
  - Bloqueo progresivo de la cuenta: a los 10 fallos 1 min, a los 15 fallos 5 min, desde los 20 fallos 15 min.
  - Las claves de rate limit usan el correo escrito, exista o no la cuenta.
  - Un login correcto reinicia el contador de fallos.
  - En la demo, la "IP" es el navegador.
- **Contraseñas en la demo:**
  - PBKDF2-HMAC-SHA256 con **600.000 iteraciones** y salt aleatorio de 16 bytes por usuario.
  - La comparación se hace en tiempo constante.
  - Se rechazan hashes con menos iteraciones.
  - El backend usará Argon2.
- **Sesión:**
  - Access token de 15 min, solo en memoria (`TokenStore`).
  - Refresh token de 7 días con **rotación** en cada uso. El servidor guarda solo su SHA-256.
  - Si se reutiliza un refresh ya rotado, se revocan todas las sesiones del usuario.
  - Cerrar sesión revoca el refresh y el access token.
  - En la demo, la cookie HttpOnly se simula en `localStorage` (excepción documentada arriba). En producción, la cookie y el CSRF los manejará FastAPI.
  - `AuthProvider` hace una sola renovación a la vez: dos refresh simultáneos parecerían un robo.
- **Redirección abierta:** `?volver=` solo acepta rutas internas (`getSafeRedirect`). Cualquier otro valor lleva al inicio del rol.
  - Se rechaza lo que no empiece por `/`, lo que empiece por `//`, lo que contenga `://` o `\`, los caracteres de control y lo que pase de 512 caracteres.
- **Bitácora de auditoría** (`auth.login`, `auth.logout`, `auth.login_failed`, `auth.locked`, `demo.reset`):
  - Registra quién, qué y cuándo.
  - El correo va completo solo para admins (personal); el de clientes y el de cuentas desconocidas va enmascarado (`j***@correo.co`).
  - Nunca se guardan contraseñas.
  - Máximo 500 entradas en la demo.
- **noindex:** `/ingresar`, `/registro`, `/mi-cuenta`, `/admin/*` y la página 403. El build de demo agrega además `noindex, nofollow` a todo el sitio.
- **Build:**
  - `npm run build` **falla** si `VITE_USE_MOCK` no es `false`.
  - La demo se construye con `npm run build:demo` (`--mode demo`).
  - Con `VITE_USE_MOCK=false`, el código de la demo (mock, `localStorage`, credenciales y banner) **se elimina del bundle**; verificado con grep.
  - Para mostrar algo solo en la demo hay que usar el literal `import.meta.env.VITE_USE_MOCK !== 'false'` dentro del propio módulo. Un valor importado de otro chunk no se elimina.
- **Herramientas de Claude Code:**
  - Un hook bloquea leer, editar o mencionar en comandos los archivos de entorno con secretos (salvo la plantilla de ejemplo).
  - El subagente `security-reviewer` revisa cada cierre de fase.
