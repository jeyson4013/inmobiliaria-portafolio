# Instrucciones para Claude (memoria del proyecto)

Plataforma inmobiliaria para Medellín (marca: Guayacán Inmobiliaria). Frontend React + TypeScript + Tailwind
(completo, F1–F8) y backend Java 25 + Spring Boot 4 + PostgreSQL (en construcción por fases).
Repo: `jeyson4013/inmobiliaria-portafolio`, rama `main`. El repo `jeyson4013/inmobiliaria-medellin` NO se toca.

## Antes de cualquier tarea, leer en orden

1. `docs/prompt-portafolio.md` (local, no versionado): objetivo, reglas de trabajo y fases del backend.
2. `docs/plan-backend.md`: plan aprobado (decisiones D1–D4, contrato de la API, módulos, modelo de datos, endpoints).
3. `docs/07-bitacora.md`: última entrada = estado real del proyecto.
4. Según la tarea: `docs/02-reglas-seguridad.md` (seguridad), `docs/03-arquitectura-frontend.md` (frontend),
   `docs/04-sistema-diseno.md` (UI), `docs/05-checklist-despliegue.md` (publicar), `docs/01-contexto-producto.md` (negocio y roadmap).
5. Skills del proyecto: índice en `docs/skills.md`.

## Reglas de trabajo

- Responder en español, claro y sencillo. Cerrar cada respuesta con "Resumen de lo implementado" y "Siguientes pasos".
- **Fases estrictas:** no escribir código de la siguiente fase sin aprobación explícita del usuario.
- **Preguntar solo lo necesario:** decisiones grandes de arquitectura o diseño (dar opciones y esperar la elección) y
  acciones irreversibles. Lo demás: decidir con criterio, anotarlo en la bitácora y seguir.
- Algunas partes las escribe el usuario (lista en `docs/prompt-portafolio.md`): dejárselas y revisarlas.
- Todo componente de UI: responsive (320–1920 px) y accesible (axe sin problemas).

## Commits

- **Claude hace los commits** (autorizado por el usuario el 2026-12-08): al cerrar cada paso o fase, después de pasar
  la skill `revisar-antes-de-push`.
- Mensajes en español con formato convencional: `feat(backend): ...`, `fix(frontend): ...`, `docs: ...`, `chore: ...`, `test: ...`.
  Sin nombres de marca en el mensaje.
- Push: si hay credenciales de GitHub disponibles, hacer push; si no, dejar el commit local y avisar al usuario que ejecute `git push`.
- Nunca `git push --force` sin pedirlo al usuario. Nunca reescribir commits que ya estén en GitHub.

## Seguridad (no negociable)

- Hook activo: bloquea leer, editar o mencionar en comandos los archivos `.env*` (salvo `.env.example`). Nunca leer `.env.local`.
  Si falta una variable, agregarla sin valor al `.env.example` correspondiente y pedir al usuario que la complete.
- Ningún secreto en el repo. Llaves de AWS solo en GitHub Secrets. Credenciales del admin solo por variables de entorno.
- Al cerrar cada fase, ejecutar el subagente `security-reviewer` y anotar su veredicto en la bitácora.

## Frontend (`frontend/`)

- Los comandos `npm` se ejecutan dentro de `frontend/`.
- Verificar antes de entregar: `npm test`, `npm run lint`, `npm run build:demo`, `npm audit`.
  `npm run build` FALLA a propósito con el mock activo: verificarlo.
- Código solo para la demo: condicionarlo con el literal `import.meta.env.VITE_USE_MOCK !== 'false'` en el propio módulo.
- Todo endpoint de admin nuevo va en `ADMIN_ENDPOINTS` (`roles.test.ts`) y tiene su prueba de 403 en el backend.
- Componentes y servicios: seguir `docs/03` (Capa de Servicios, DTO `snake_case`, mappers, `ApiError`).
- Al agregar dependencias, recordar al usuario ejecutar `npm install`.

## Backend (`backend/`, desde la Fase 1)

- Convenciones: skill `spring-convenciones`. El contrato de la API está en la sección 1 de `docs/plan-backend.md`.
- Verificar antes de entregar: `mvn verify` (pruebas + build) dentro de `backend/`. Sin JDK local: comando con Docker del README.
- Versiones: Spring Boot 4.2.0, springdoc 3.2.0, PostgreSQL 17 (Docker y Testcontainers). Paquete raíz `co.inmobiliaria`.
- Levantar en local: `docker compose -f infra/docker-compose.yml up --build` (requiere `infra/.env`).
- Consultas de métricas e índices: skill `sql-performance`.
- Cualquier recurso de AWS: skill `aws-costos` ANTES de crearlo.

## Flujo de trabajo con superpowers (desde 2026-12-10)

Las skills de superpowers marcan el proceso; las reglas de este archivo tienen prioridad sobre ellas.

| Momento | Skill | Cómo se aplica aquí |
|---|---|---|
| Inicio de una fase o funcionalidad nueva | `brainstorming` | Diseño y opciones antes de código. Solo las preguntas necesarias, y opciones para las decisiones grandes |
| Plan de la fase | `writing-plans` | Plan detallado por fase en `docs/planes/`; `docs/plan-backend.md` sigue siendo el plan general |
| Implementación | `test-driven-development` + `executing-plans` | Prueba primero. Ejecución en esta sesión; subagentes solo si el usuario lo pide |
| Algo falla | `systematic-debugging` | Causa raíz antes de proponer arreglos |
| Antes de decir "listo" o hacer commit | `verification-before-completion` + skill `revisar-antes-de-push` | Evidencia (salida de pruebas y build) antes de afirmar que funciona |
| Cierre de fase | `requesting-code-review` + subagente `security-reviewer` | Revisión de código y de seguridad antes de fusionar |
| Fusionar la rama de la fase | `finishing-a-development-branch` | Una rama por fase (`fase-N-...`) que se fusiona en `main` al cerrar. Sin worktrees |

## Al cerrar cada fase

1. Verificaciones del frontend y del backend en verde.
2. Subagente `security-reviewer`.
3. Entrada en `docs/07-bitacora.md` (fecha, fase, archivos, decisiones y por qué, pruebas con resultado, pendientes, hash del commit).
4. Skill `explicar-fase` (entrada en `docs/aprendizajes.md`).
5. Marcar la fase en el roadmap de `docs/01-contexto-producto.md` y en `docs/plan-backend.md`.
6. Skill `revisar-antes-de-push` y commit.

## Estado actual

- Fase 0 cerrada (plan aprobado, commit `16dded1`). `CLAUDE.md` y skills creados (2026-12-08).
- Archivos locales (en `.gitignore`, nunca hacer commit): `.claude/skills/`, `docs/skills/`, `docs/skills.md`,
  `docs/prompt-portafolio.md` y `docs/aprendizajes.md`.
- **Pendiente antes de la Fase 1:** mover `docs/skills/` a `.claude/skills/` (sin commit) y
  actualizar `.claude/agents/security-reviewer.md` de FastAPI/Argon2/Pydantic/pytest a Spring Security/BCrypt/Bean Validation/`./mvnw verify`.
  Ambos requieren escribir en `.claude/`, que solo se puede hacer desde Claude Code local (VS Code) o a mano.
- **Fase 1 en curso** (rama `fase-1-backend`): frontend movido a `frontend/` (en `main`); backend base escrito.
  Compila y `mvn verify` pasa (34 pruebas). Pendiente: la parte del usuario (`visits`, guía local en `docs/notas/`)
  y la revisión de seguridad. Al pasar todo: cerrar la fase y fusionar en `main`.
- Pruebas sin JDK local: `mvn verify` dentro de Docker (comando en el README, con caché `maven-repo`).
- Mapas: Google Maps (key y Map ID en `.env.local`, que nunca se lee). Diseño: dirección B "Medellín cálida".
