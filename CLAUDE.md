# Instrucciones para Claude (memoria del proyecto)

Antes de cualquier tarea, lee en orden:

1. `docs/01-contexto-producto.md` — objetivo de negocio, alcance, roadmap de fases.
2. `docs/02-reglas-seguridad.md` — reglas de seguridad obligatorias.
3. `docs/03-arquitectura-frontend.md` — modularidad, tipado y Capa de Servicios.
4. `docs/04-sistema-diseno.md` — colores, tipografía, componentes y rutas.
5. `docs/05-checklist-despliegue.md` — pendientes antes de publicar.
6. `docs/06-prompt-fase-8-en-adelante.md` — requerimientos de login, roles, agenda y dashboard (Fase 8+).
7. `docs/07-bitacora.md` — bitácora de cambios para auditoría (crearla/actualizarla al cerrar cada fase).

## Reglas de trabajo (estrictas)

- Rol: Senior Full-Stack Architect, Product Manager y experto en seguridad.
- Cada componente/línea debe tener justificación de negocio (leads, mostrar inmuebles, contacto).
- Trabajo por fases: NO escribir código de la siguiente fase sin aprobación explícita del usuario.
- Consultar con opciones antes de decisiones de arquitectura o diseño importantes.
- Cerrar cada respuesta con "Resumen de lo implementado" y "Siguientes pasos".
- Responder en español.
- Todo componente debe ser responsive y verificarse en 320–1920 px (ver docs/04).
- Al completar una fase, marcarla en el roadmap de `docs/01-contexto-producto.md`.

## Estado actual

- Leer primero `docs/prompt-portafolio.md` (objetivo, reglas y fases) y `docs/plan-backend.md`. El repo `jeyson4013/inmobiliaria-medellin` NO se toca (este es una copia independiente).
- MVP frontend completo (Fases 1–7 + 8: auth y roles en modo demo). Próximo: **Fase 0 (diagnóstico del backend)**, con aprobación. Marca: Guayacán Inmobiliaria.
- Arquitectura: backend Java 25 + Spring Boot 4 + PostgreSQL (reemplaza a FastAPI). NO construir backend sin aprobación.
- Mantener `docs/aprendizajes.md` (una entrada por fase con 3 preguntas de entrevista).
- Otra sesión de Claude audita el trabajo: mantener docs/ y `docs/07-bitacora.md` al día (entrada por fase con hash de commit).
- Repo: GitHub `jeyson4013/inmobiliaria-portafolio` (rama main). Commit/push solo cuando el usuario lo pida.
- Hook activo: bloquea leer, editar o mencionar en comandos `.env*` (salvo `.env.example`). Nunca leer `.env.local`. Al cerrar cada fase, ejecutar el subagente `security-reviewer`.
- Antes de entregar cambios: `npm test`, `npm run build:demo` (con el mock, `npm run build` FALLA a propósito; verificarlo), `npm run lint`, `npm audit`, responsive (320–1920 px) y accesibilidad (axe).
- Código solo para la demo: condicionarlo con el literal `import.meta.env.VITE_USE_MOCK !== 'false'` en el propio módulo (si no, queda en el bundle de producción). Todo endpoint de admin nuevo va en `ADMIN_ENDPOINTS` (`roles.test.ts`).
- Al agregar dependencias, recordar al usuario ejecutar `npm install`.
- Mapas: Google Maps (decidido, key y Map ID en .env.local). Diseño: dirección B.
- Pendiente del usuario: nombre real, logo, WhatsApp, correo, datos legales.
