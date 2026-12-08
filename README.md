# Guayacán Inmobiliaria

Plataforma web para mostrar apartamentos en venta y arriendo en Medellín: catálogo con filtros, ficha
de cada inmueble con mapa, contacto por WhatsApp y formulario, y cuentas con roles (cliente y
administrador).

- **Frontend:** React + TypeScript + Tailwind.
- **Backend (en desarrollo):** Java 25 + Spring Boot 4 + PostgreSQL. Hoja de ruta en
  [`docs/plan-backend.md`](docs/plan-backend.md).

Documentación completa en [`docs/`](docs/).

## Frontend (`frontend/`)

Requisitos: Node.js 22 LTS (mínimo 20.19). Los comandos se ejecutan dentro de `frontend/`.

| Comando           | Uso                                                                    |
| ----------------- | ---------------------------------------------------------------------- |
| `npm install`     | Instalar dependencias (primera vez y cada vez que cambie package.json) |
| `npm run dev`     | Servidor de desarrollo en http://localhost:5173                        |
| `npm run build`   | Build de producción en `dist/` (incluye chequeo de tipos)              |
| `npm run preview` | Probar el build con las cabeceras de seguridad de producción           |
| `npm run lint`    | Linter (Oxlint)                                                        |
| `npm run format`  | Formatear con Prettier                                                 |

### Variables de entorno

Copia `frontend/.env.example` como `frontend/.env.local`. Todas las variables `VITE_` son públicas: nunca pongas secretos.

## Antes de publicar

Sigue [`docs/05-checklist-despliegue.md`](docs/05-checklist-despliegue.md).
