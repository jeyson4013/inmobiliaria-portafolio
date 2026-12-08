# Plan del backend

> **Estado: borrador.** Este documento se completa en la **Fase 0 (Diagnóstico)**: estructura
> `frontend/` + `backend/`, módulos, entidades y plan por fase. Contexto completo y reglas en
> `docs/prompt-portafolio.md`.

## Objetivo

Backend en **Java 25 (LTS) + Spring Boot 4 + PostgreSQL**: API REST documentada, seguridad con JWT
y roles (OWASP), SQL optimizado para el panel de métricas, pruebas automatizadas con CI/CD, eventos
con SQS + Lambda y despliegue en AWS. Todo al menor costo posible: desarrollo local con Docker
Compose y LocalStack; AWS real solo al final, dentro del Free Tier.

## Pasos pendientes

- [ ] **Fase 0:** diagnóstico del repo, propuesta de estructura (`frontend/` y `backend/`) y plan
      completo en este documento. Sin código.
- [ ] **Entre la Fase 0 y la Fase 1 (pedido del usuario, 2026-12-08):** crear un `CLAUDE.md` nuevo
      (el actual viene del repo original y está desactualizado) y skills propias del proyecto en
      `.claude/skills/`:
  - `spring-convenciones`: convenciones de código Spring Boot del proyecto.
  - `aws-costos`: revisión de costos antes de crear o cambiar recursos de AWS.
  - `sql-performance`: cómo medir y documentar consultas con `EXPLAIN ANALYZE`.
  - `revisar-antes-de-push`: lista de verificación (secretos, pruebas, build, lint) antes de cada push.
  - `explicar-fase`: actualizar `docs/aprendizajes.md` al cerrar cada fase.
- [ ] **Fases 1–7 (y 8 opcional):** según `docs/prompt-portafolio.md`, una por una y con aprobación.
