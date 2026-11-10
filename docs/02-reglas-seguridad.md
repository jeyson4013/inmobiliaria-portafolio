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
