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
