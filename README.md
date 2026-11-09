# Inmobiliaria Medellín · MVP Frontend

Showroom virtual 24/7 de apartamentos en Medellín. Contexto completo en [`docs/`](docs/).

## Requisitos

- Node.js 22 LTS (mínimo 20.19)

## Comandos

| Comando           | Uso                                                                    |
| ----------------- | ---------------------------------------------------------------------- |
| `npm install`     | Instalar dependencias (primera vez y cada vez que cambie package.json) |
| `npm run dev`     | Servidor de desarrollo en http://localhost:5173                        |
| `npm run build`   | Build de producción en `dist/` (incluye chequeo de tipos)              |
| `npm run preview` | Probar el build con las cabeceras de seguridad de producción           |
| `npm run lint`    | Linter (Oxlint)                                                        |
| `npm run format`  | Formatear con Prettier                                                 |

## Variables de entorno

Copia `.env.example` como `.env.local`. Todas las variables `VITE_` son públicas: nunca pongas secretos.

## Antes de publicar

Sigue [`docs/05-checklist-despliegue.md`](docs/05-checklist-despliegue.md).
